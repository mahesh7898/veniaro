"use client";

/**
 * Open/close bus for Veniaro AI.
 *
 * The panel is mounted once in the site layout, but the buttons that open it
 * live anywhere — a closing CTA band, a footer link, a service page. Rather
 * than lifting state into another React provider around the whole tree (and
 * making every page that renders a trigger a client component), triggers
 * dispatch a window event and the single mounted panel listens for it.
 *
 * Two consequences worth knowing: it only works after hydration, which is fine
 * because the panel cannot open before then anyway; and there is no shared
 * state to read, so a trigger cannot render "chat is open" styling. Neither
 * matters for the one job it has.
 */

const OPEN_EVENT = "veniaro:chat-open";

export type OpenChatDetail = {
  /** Optional message to send immediately on open — used by quick actions. */
  prompt?: string;
};

/** Ask the mounted panel to open. Safe to call during SSR (no-ops). */
export function openChat(detail: OpenChatDetail = {}): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<OpenChatDetail>(OPEN_EVENT, { detail }));
}

/** Subscribe the panel to open requests. Returns an unsubscribe function. */
export function onOpenChat(
  handler: (detail: OpenChatDetail) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (event: Event) => {
    handler((event as CustomEvent<OpenChatDetail>).detail ?? {});
  };
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
