import { z } from "zod";

/**
 * Veniaro AI — the contract between the chat UI, the internal API route and
 * whatever agent backend sits behind it.
 *
 * The brief's constraint is that the backend must not be hardcoded into the UI.
 * That boundary is this file: the client knows only about `ChatRequest` and
 * `ChatReply`, the route knows only how to forward the former and normalise
 * whatever comes back into the latter. Swapping n8n for a different agent means
 * editing `normaliseAgentReply` and the fetch in `app/api/chat/route.ts`, and
 * nothing in `components/`.
 */

/**
 * Hard limits, enforced on both sides.
 *
 * `maxHistory` matters for cost as much as for payload size: every forwarded
 * turn is tokens the agent pays for, and an n8n Agent node usually keeps its
 * own memory keyed on `sessionId` anyway, so the history we send is a fallback
 * for stateless workflows rather than the primary transcript.
 */
export const CHAT_LIMITS = {
  /** Per message, in characters. Roughly 300 tokens. */
  maxMessageChars: 1200,
  /** Turns forwarded upstream alongside the new message. */
  maxHistory: 12,
  /** Turns accepted from the client before we reject the request outright. */
  maxHistoryAccepted: 40,
  /** Replies longer than this are truncated rather than rejected. */
  maxReplyChars: 4000,
} as const;

export const chatRoleSchema = z.enum(["user", "assistant"]);

export const chatMessageSchema = z.object({
  role: chatRoleSchema,
  content: z.string().min(1).max(CHAT_LIMITS.maxMessageChars),
});

/**
 * What the browser is allowed to send. Anything not described here is dropped
 * before the upstream call — the client must never be able to inject fields
 * into the agent's input, because those fields become part of a prompt.
 */
export const chatRequestSchema = z.object({
  /** Opaque per-tab id. The agent uses it as its conversation memory key. */
  sessionId: z
    .string()
    .min(8)
    .max(64)
    .regex(/^[A-Za-z0-9_-]+$/, "Invalid session id."),
  message: z
    .string()
    .trim()
    .min(1, "Type a message first.")
    .max(CHAT_LIMITS.maxMessageChars, "That message is too long."),
  history: z.array(chatMessageSchema).max(CHAT_LIMITS.maxHistoryAccepted).optional(),
  /** The route the visitor is on, so the agent can answer in context. */
  path: z.string().max(200).optional(),
});

export type ChatRole = z.infer<typeof chatRoleSchema>;
export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;

/** What the route returns on success. Plain text only — never markup. */
export type ChatReply = {
  reply: string;
  /** Optional follow-up prompts the agent offers. Max four, short. */
  suggestions?: string[];
};

// ---------------------------------------------------------------------------
// Reply normalisation
// ---------------------------------------------------------------------------

/**
 * Keys an agent backend might put its answer under, in priority order.
 *
 * n8n is the reason this list is long: a "Respond to Webhook" node returns
 * whatever the last node produced, so the same workflow yields `{output: …}`
 * from an Agent node, `{text: …}` from a raw LLM node, `[{json: {…}}]` when
 * items pass through unchanged, and a bare string when someone sets the
 * response to text. Guessing here is cheaper than asking every future
 * workflow author to match one shape exactly.
 */
const REPLY_KEYS = [
  "reply",
  "output",
  "text",
  "message",
  "answer",
  "response",
  "content",
] as const;

const CONTAINER_KEYS = ["data", "json", "body", "result"] as const;

/** Depth-limited search for the first non-empty string in a payload. */
function firstString(value: unknown, depth = 0): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (depth >= 4) return null;

  if (Array.isArray(value)) {
    for (const entry of value) {
      const found = firstString(entry, depth + 1);
      if (found) return found;
    }
    return null;
  }

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of REPLY_KEYS) {
      if (key in record) {
        const found = firstString(record[key], depth + 1);
        if (found) return found;
      }
    }
    for (const key of CONTAINER_KEYS) {
      if (key in record) {
        const found = firstString(record[key], depth + 1);
        if (found) return found;
      }
    }
  }

  return null;
}

/** Follow-up chips, if the workflow chose to send any. */
function pickSuggestions(payload: unknown): string[] | undefined {
  const source = Array.isArray(payload) ? payload[0] : payload;
  if (!source || typeof source !== "object") return undefined;

  const record = source as Record<string, unknown>;
  const raw =
    record.suggestions ??
    record.quickReplies ??
    (record.data as Record<string, unknown> | undefined)?.suggestions;
  if (!Array.isArray(raw)) return undefined;

  const list = raw
    .filter((entry): entry is string => typeof entry === "string")
    .map((entry) => entry.trim().slice(0, 64))
    .filter((entry) => entry.length > 0)
    .slice(0, 4);

  return list.length > 0 ? list : undefined;
}

/**
 * Keys that mark a payload as an error envelope rather than an answer.
 *
 * This exists because n8n answers 200 from more places than you would expect:
 * an error branch, a "Respond to Webhook" node wired to a failed sub-node, or
 * the workflow's own error output all return a normal status with a body like
 * `{ message: "...", hint: "...", stack: "..." }`. `message` is also a
 * legitimate reply key, so without this check `firstString` would find the
 * error text and render n8n internals — node names, credential failures,
 * stack fragments — straight into a chat bubble as the assistant's answer.
 */
const ERROR_KEYS = [
  "error",
  "errorMessage",
  "errorDetails",
  "errorDescription",
  "stack",
  "hint",
  "severity",
  "httpCode",
] as const;

/** True when the payload (or its first item / container) declares a failure. */
function looksLikeErrorEnvelope(value: unknown, depth = 0): boolean {
  if (depth >= 3 || !value || typeof value !== "object") return false;

  if (Array.isArray(value)) {
    return value.some((entry) => looksLikeErrorEnvelope(entry, depth + 1));
  }

  const record = value as Record<string, unknown>;
  if (ERROR_KEYS.some((key) => record[key] != null && record[key] !== "")) {
    return true;
  }
  if (record.success === false || record.ok === false) return true;

  return CONTAINER_KEYS.some(
    (key) => key in record && looksLikeErrorEnvelope(record[key], depth + 1),
  );
}

/**
 * Turn an arbitrary webhook payload into a `ChatReply`, or `null` when there
 * is no usable text in it.
 *
 * Returning `null` rather than a placeholder string is deliberate: the route
 * then answers with an explicit error and the UI offers a human, instead of
 * the visitor being handed an empty bubble that looks like the AI ignored them.
 * An error envelope is treated the same way — a 200 that carries a failure is
 * still a failure, and its text is for our logs, not the visitor.
 */
export function normaliseAgentReply(payload: unknown): ChatReply | null {
  if (looksLikeErrorEnvelope(payload)) return null;

  const text = firstString(payload);
  if (!text) return null;

  const reply =
    text.length > CHAT_LIMITS.maxReplyChars
      ? `${text.slice(0, CHAT_LIMITS.maxReplyChars).trimEnd()}…`
      : text;

  const suggestions = pickSuggestions(payload);
  return suggestions ? { reply, suggestions } : { reply };
}

/** Trim a transcript to the last N turns, oldest first. */
export function trimHistory(
  history: readonly ChatMessage[] | undefined,
  max = CHAT_LIMITS.maxHistory,
): ChatMessage[] {
  if (!history?.length) return [];
  return history.slice(-max).map(({ role, content }) => ({ role, content }));
}
