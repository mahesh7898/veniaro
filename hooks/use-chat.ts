"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CHAT_LIMITS, type ChatMessage } from "@/lib/chat";

/**
 * Veniaro AI conversation state.
 *
 * Deliberately the only module in the client that knows the endpoint exists.
 * The panel renders `messages`, `status` and `error`; it never fetches. That is
 * the modular boundary the brief asks for — moving off n8n, or adding streaming
 * later, changes this file and `app/api/chat/route.ts` and nothing else.
 */

const ENDPOINT = "/api/chat";

export type ChatStatus = "idle" | "sending" | "error";

export type ChatTurn = ChatMessage & { id: string };

export type ChatError = {
  message: string;
  /** `not_configured` means the backend is absent, not broken — the UI says so. */
  code?: string;
};

/** Per-tab id, reused as the agent's memory key. */
function createSessionId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Survive a reload within the same tab so a refresh mid-conversation does not
 * silently start a new thread on the agent side. `sessionStorage` can throw in
 * private modes, hence the guards.
 */
function readSessionId(): string {
  const KEY = "veniaro.chat.session";
  try {
    const existing = window.sessionStorage.getItem(KEY);
    if (existing && /^[A-Za-z0-9_-]{8,64}$/.test(existing)) return existing;
    const fresh = createSessionId();
    window.sessionStorage.setItem(KEY, fresh);
    return fresh;
  } catch {
    return createSessionId();
  }
}

export function useChat() {
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [error, setError] = useState<ChatError | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const sessionId = useRef<string | null>(null);
  // Kept in a ref as well as state so `send` never depends on a stale closure
  // when two messages are queued quickly.
  const transcript = useRef<ChatTurn[]>([]);
  const inFlight = useRef<AbortController | null>(null);

  /**
   * Send a message. Resolves `true` when the turn was accepted, `false` when it
   * was refused (empty after trimming, or a request already in flight) — the
   * composer uses that to put the visitor's text back rather than losing it.
   */
  const send = useCallback(async (raw: string): Promise<boolean> => {
    const text = raw.trim().slice(0, CHAT_LIMITS.maxMessageChars);
    if (!text || inFlight.current) return false;

    sessionId.current ??= readSessionId();

    const history = transcript.current.map(({ role, content }) => ({
      role,
      content,
    }));

    const outgoing: ChatTurn = { id: createSessionId(), role: "user", content: text };
    transcript.current = [...transcript.current, outgoing];
    setMessages(transcript.current);
    setSuggestions([]);
    setError(null);
    setStatus("sending");

    const controller = new AbortController();
    inFlight.current = controller;

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sessionId.current,
          message: text,
          history,
          path: window.location.pathname,
        }),
        signal: controller.signal,
      });

      const body = (await res.json().catch(() => null)) as
        | { reply?: string; suggestions?: string[]; error?: string; code?: string }
        | null;

      if (!res.ok || !body?.reply) {
        setError({
          message: body?.error ?? "Veniaro AI is unavailable right now.",
          code: body?.code,
        });
        setStatus("error");
        return true;
      }

      const incoming: ChatTurn = {
        id: createSessionId(),
        role: "assistant",
        content: body.reply,
      };
      transcript.current = [...transcript.current, incoming];
      setMessages(transcript.current);
      setSuggestions(body.suggestions ?? []);
      setStatus("idle");
      return true;
    } catch (err) {
      // An abort is a deliberate reset, not a failure to report.
      if (err instanceof DOMException && err.name === "AbortError") return true;
      setError({ message: "Network error. Check your connection and try again." });
      setStatus("error");
      return true;
    } finally {
      inFlight.current = null;
    }
  }, []);

  /**
   * Retry the last user message without the visitor retyping it.
   *
   * The in-flight check has to happen *before* the transcript is mutated: `send`
   * refuses while a request is open, so removing the turn first would delete the
   * visitor's message from the UI and never resend it.
   */
  const retry = useCallback(() => {
    if (inFlight.current) return;
    const lastUser = [...transcript.current].reverse().find((t) => t.role === "user");
    if (!lastUser) return;
    // Drop it so `send` does not duplicate the bubble.
    transcript.current = transcript.current.filter((t) => t.id !== lastUser.id);
    setMessages(transcript.current);
    void send(lastUser.content);
  }, [send]);

  const reset = useCallback(() => {
    inFlight.current?.abort();
    inFlight.current = null;
    transcript.current = [];
    setMessages([]);
    setSuggestions([]);
    setError(null);
    setStatus("idle");
    // New thread means a new memory key upstream.
    sessionId.current = createSessionId();
    try {
      window.sessionStorage.setItem("veniaro.chat.session", sessionId.current);
    } catch {
      /* private mode — the in-memory id still works for this session */
    }
  }, []);

  // Cancel any open request when the consumer unmounts, so the response does
  // not resolve into setState calls on a torn-down tree.
  useEffect(() => () => inFlight.current?.abort(), []);

  return { messages, status, error, suggestions, send, retry, reset };
}
