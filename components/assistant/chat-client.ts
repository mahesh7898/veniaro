import { CONTEXT_LIMIT, MESSAGE_LIMIT, type ChatMode, type ChatReply, type Lead } from "@/lib/assistant/types";

export type Turn = { role: "assistant" | "user"; content: string };

export async function checkMode(signal: AbortSignal): Promise<ChatMode> {
  const response = await fetch("/api/chat", {
    cache: "no-store", signal: AbortSignal.any([signal, AbortSignal.timeout(5000)]),
  });
  if (!response.ok) throw new Error("Connection check failed");
  const { mode } = await response.json();
  if (mode !== "mock" && mode !== "configured" && mode !== "unavailable") throw new Error("Unknown mode");
  return mode;
}

type ChatRequest = { kind: "chat"; message: string; context: Turn[] };
type LeadRequest = { kind: "lead"; lead: Lead; requestId: string; consent: true };
type Delivery = { submitted: true } | { simulated: true };

async function post<T>(sessionId: string, input: ChatRequest | LeadRequest, signal: AbortSignal): Promise<T> {
  const section = Array.from(document.querySelectorAll("main section[id]")).find(element => {
    const { top, bottom } = element.getBoundingClientRect();
    return top <= innerHeight * .45 && bottom > innerHeight * .45;
  });
  const hash = section?.id ? "#" + section.id : "";
  const page = location.pathname + (/^#[\w-]+$/.test(hash) ? hash : "");
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.any([signal, AbortSignal.timeout(20000)]),
    body: JSON.stringify({ sessionId, page, language: navigator.language, ...input }),
  });
  if (!response.ok) {
    if (response.status === 429) throw new Error("Too many messages. Please wait a minute and retry.");
    throw new Error("The assistant couldn’t reply. Please try again.");
  }
  return response.json();
}

export function ask(sessionId: string, message: string, history: Turn[], signal: AbortSignal) {
  const context = history.slice(-CONTEXT_LIMIT).map(({ role, content }) => ({
    role, content: content.slice(0, MESSAGE_LIMIT),
  }));
  return post<ChatReply>(sessionId, { kind: "chat", message, context }, signal);
}

export function submitLead(sessionId: string, lead: Lead, requestId: string, signal: AbortSignal) {
  return post<Delivery>(sessionId, { kind: "lead", consent: true, lead, requestId }, signal);
}
