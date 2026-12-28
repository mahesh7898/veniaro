"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, m } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";
import { VeniaroBot, type BotState } from "@/components/v2/veniaro-bot";
import { BOT_NUDGES, CHAT, CHAT_ENABLED } from "@/constants/chat";
import { useBotNudge } from "@/hooks/use-bot-nudge";
import { useChat, type ChatTurn } from "@/hooks/use-chat";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/use-media-query";
import { CHAT_LIMITS } from "@/lib/chat";
import { onOpenChat } from "@/lib/chat-events";
import { EASE_SNAP } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Veniaro AI — the chat surface.
 *
 * Mounted once, in `app/(site)/layout.tsx`. Opens from its own launcher or from
 * any `ChatTrigger` elsewhere on the page, via the window event in
 * `lib/chat-events.ts`. All transport lives in `hooks/use-chat.ts`, so this file
 * only renders state.
 *
 * Two structural notes:
 *
 * 1. It portals to `document.body`, which puts it outside the layout's
 *    `.vb-root` wrapper — so the panel re-applies `vb-root` itself to get the
 *    tokens, the default ink border colour and the accent focus ring. The
 *    Archivo font variable is scoped to that same wrapper and does *not* cross
 *    the portal, which is why nothing in here uses display type: the panel is
 *    mono labels and body sans by design, and would silently fall back to Inter
 *    otherwise.
 *
 * 2. `modal` follows the breakpoint. On mobile the panel is a full-screen sheet,
 *    so it takes the focus trap and scroll lock a modal gives; on desktop it is
 *    a corner panel and the page behind it stays scrollable and readable.
 *
 * Replies render as plain text — `whitespace-pre-wrap`, no markdown parser, no
 * `dangerouslySetInnerHTML`. Model output is untrusted input, and a chat bubble
 * is not worth an HTML injection surface.
 */
export function VeniaroAi() {
  // A build-time constant, so this branch is stable across renders and the
  // hooks below never mount conditionally.
  if (!CHAT_ENABLED) return null;
  return <ChatSurface />;
}

function ChatSurface() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const { messages, status, error, suggestions, send, retry, reset } = useChat();

  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { nudge, dismiss: dismissNudge } = useBotNudge({ panelOpen: open });
  const reduceMotion = usePrefersReducedMotion();
  const logRef = useRef<HTMLDivElement>(null);

  // No manual scroll lock: on mobile the dialog is modal, so Radix already
  // holds the body. Adding `useLockBody` on top of that races its restore and
  // can leave the page unscrollable after close.

  // Triggers anywhere on the page ask us to open, optionally with a first
  // message already chosen.
  useEffect(
    () =>
      onOpenChat((detail) => {
        setOpen(true);
        if (detail.prompt) void send(detail.prompt);
      }),
    [send],
  );

  // Keep the newest turn in view. Instant under reduced motion.
  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, status, reduceMotion]);

  /** The backend is absent rather than broken — retrying cannot help. */
  const notConfigured = error?.code === "not_configured";
  const sending = status === "sending";

  /**
   * The beat after a reply lands: `responding` → `happy` → rest.
   *
   * This is the one piece of the bot's behaviour that has no standing signal to
   * read — a reply either just arrived or it did not — so it is a short
   * sequence rather than a flag. It exists because `happy` was previously the
   * *resting* face, which is the mistake the brief warns about: a permanent
   * grin is decoration, whereas a brief one is a reaction. 0.9s of eye pulse
   * while the answer is being read, then 1.2s of arcs and a nod, then idle.
   *
   * Keyed to the message id so a re-render cannot restart it, and both timers
   * are cleared on change so a fast follow-up reply cannot stack two sequences.
   */
  const lastTurn = messages[messages.length - 1];
  const [beat, setBeat] = useState<"rest" | "responding" | "happy">("rest");
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  useEffect(() => {
    if (!lastTurn || lastTurn.role !== "assistant") return;
    setBeat("responding");
    setActiveReplyId(lastTurn.id);
    const toHappy = setTimeout(() => setBeat("happy"), 900);
    const toRest = setTimeout(() => {
      setBeat("rest");
      setActiveReplyId(null);
    }, 2100);
    return () => {
      clearTimeout(toHappy);
      clearTimeout(toRest);
    };
  }, [lastTurn?.id, lastTurn?.role]);

  /**
   * The face in the panel header, read off state that already exists — never
   * set to make something happen on screen.
   *
   * Precedence, and the reason for it: a failure outranks everything, because it
   * is the only state that asks the visitor to do something; then a request in
   * flight; then the reply beat above; then rest. An empty thread gets `idle`
   * rather than a greeting expression — the greeting is the message in the
   * transcript, and having the face perform one as well is the same line
   * delivered twice.
   *
   * `minimized` belongs to the launcher and `listening`/`speaking` to voice, so
   * none of the three are reachable from here: they are chosen by *where* the
   * bot is rendered, or by a capability that does not exist yet.
   */
  const botState: BotState = error
    ? "attention"
    : sending
      ? "thinking"
      : beat === "responding"
        ? "responding"
        : beat === "happy"
          ? "happy"
          : "idle";

  function submit() {
    const text = draft.trim();
    if (!text || sending) return;
    // Cleared optimistically so the composer feels immediate, then restored if
    // `send` refused the turn. `sending` above is React state; `send`'s own
    // guard is a ref, and the two can disagree — a prompt fired by a page
    // trigger, for instance, does not go through this function at all. Without
    // the restore the visitor's typed message would just vanish.
    setDraft("");
    void send(text).then((accepted) => {
      if (!accepted) setDraft(text);
    });
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen} modal={!isDesktop}>
      <Launcher
        obscured={open && isDesktop}
        nudge={open ? null : nudge}
        onDismissNudge={dismissNudge}
      />

      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            {/* Dimmed only on mobile, where the panel covers the page. */}
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="vb-root fixed inset-0 z-[130] bg-vb-ink/35 md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <m.div
                className={cn(
                  "vb-root fixed inset-0 z-[140] flex flex-col bg-vb-paper",
                  // Landscape notch: `inset-0` puts the panel's edges under the
                  // cutout and the rounded corners, so the header's "New"
                  // button and the close button end up partly unreachable on a
                  // phone held sideways. Insets are 0 everywhere else.
                  "pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]",
                  // Desktop: a bordered corner panel, page still usable behind.
                  "md:inset-auto md:right-6 md:bottom-6 md:h-[min(34rem,calc(100dvh-7rem))]",
                  "md:w-[23.5rem] md:border-2 md:border-vb-ink md:shadow-vb-lg md:px-0",
                )}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: isDesktop ? 14 : 24 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: isDesktop ? 10 : 24 }
                }
                transition={{ duration: reduceMotion ? 0.12 : 0.24, ease: EASE_SNAP }}
              >
                <PanelHeader
                  onReset={reset}
                  hasThread={messages.length > 0}
                  botState={botState}
                  connected={!notConfigured}
                />

                <div
                  ref={logRef}
                  role="log"
                  aria-live="polite"
                  aria-label={`${CHAT.name} conversation`}
                  // The transcript scrolls, so it needs to be reachable by
                  // keyboard: without a tab stop a keyboard-only visitor can
                  // reach the composer but never scroll back through earlier
                  // turns. `tabIndex={0}` on a scroll container is the standard
                  // fix (WCAG 2.1.1) and costs a sighted mouse user nothing.
                  tabIndex={0}
                  // `min-h-0` is what makes the log the part that scrolls. A
                  // flex child's default `min-height: auto` refuses to shrink
                  // below its content, so on a short viewport — landscape phone,
                  // 768x360 — the browser took the space out of the header,
                  // chips and composer instead and clipped their text. Those
                  // three are `shrink-0` for the same reason.
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5"
                >
                  {notConfigured ? (
                    <OfflineNotice />
                  ) : (
                    <>
                      <Greeting />
                      {messages.map((turn) => (
                        <Bubble
                          key={turn.id}
                          turn={turn}
                          active={turn.id === activeReplyId && beat === "responding"}
                        />
                      ))}
                      {sending ? <Thinking /> : null}
                      {error && !notConfigured ? (
                        <ErrorRow message={error.message} onRetry={retry} />
                      ) : null}
                    </>
                  )}
                </div>

                {!notConfigured ? (
                  <Chips
                    items={messages.length === 0 ? CHAT.quickActions : suggestions}
                    disabled={sending}
                    onPick={(text) => void send(text)}
                  />
                ) : null}

                <Composer
                  value={draft}
                  onChange={setDraft}
                  onSubmit={submit}
                  disabled={notConfigured}
                  sending={sending}
                />
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}

/**
 * Pointer proximity for the launcher.
 *
 * The brief asks the bot to react when the visitor "moves toward or hovers over"
 * it, and for the eyes to follow the interaction. Hover alone cannot do the
 * first half — by the time `pointerenter` fires, the visitor has already
 * arrived — so this measures the distance from the pointer to the widget and
 * reports two things: whether it is close enough to react, and where to look.
 *
 * The cost is the thing to be careful about, since a `pointermove` listener is
 * exactly the "continuous JS loop" the brief warns against. Four guards:
 *
 * 1. Fine pointers only. Touch devices have no cursor to approach, so the
 *    listener is never attached and press handles the reaction instead.
 * 2. Never while the panel is open, and never under reduced motion.
 * 3. Reads are coalesced into one `requestAnimationFrame`, so a 1000Hz mouse
 *    costs at most one calculation per frame.
 * 4. `look` is quantised to one decimal and `near` is a boolean, so React
 *    re-renders when the *bucket* changes — about a dozen times across a sweep
 *    of the corner rather than once per pixel.
 */
function useBotLook({
  ref,
  active,
}: {
  ref: RefObject<HTMLElement | null>;
  active: boolean;
}) {
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduceMotion = usePrefersReducedMotion();
  const [near, setNear] = useState(false);
  const [look, setLook] = useState(0);

  useEffect(() => {
    if (!active || !finePointer || reduceMotion) {
      setNear(false);
      setLook(0);
      return;
    }

    /** How close the pointer gets before the bot notices, in px. */
    const RANGE = 170;
    let frame = 0;
    let pending: { x: number; y: number } | null = null;

    const measure = () => {
      frame = 0;
      const el = ref.current;
      const p = pending;
      pending = null;
      if (!el || !p) return;

      const r = el.getBoundingClientRect();
      const dx = p.x - (r.left + r.width / 2);
      const dy = p.y - (r.top + r.height / 2);
      const isNear = Math.hypot(dx, dy) < RANGE;

      setNear((prev) => (prev === isNear ? prev : isNear));
      const next = isNear
        ? Math.round(Math.min(1, Math.max(-1, dx / 120)) * 10) / 10
        : 0;
      setLook((prev) => (prev === next ? prev : next));
    };

    const onMove = (e: PointerEvent) => {
      pending = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(measure);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [active, finePointer, reduceMotion, ref]);

  return { near, look };
}

/**
 * The launcher: a pill and the bot, as one control.
 *
 * Composition follows the reference sheet — ink pill above, character below,
 * lime dot when there is something to say. It is a **single button** containing
 * both rather than two adjacent targets, so there is one tab stop and one hit
 * area; the brief's "clicking either the robot or the trigger opens the chat"
 * is satisfied by there being only one thing to click.
 *
 * Sits below the mobile-nav sheet's z-index so an open menu is never fought
 * over, and above nothing else — bottom-right is otherwise empty on every route.
 *
 * `obscured` is set while the desktop panel is open. The panel is deliberately
 * non-modal there (`modal={!isDesktop}`), so Radix does not mark the rest of the
 * page inert — and the panel is anchored to the same corner, which left the
 * launcher sitting *underneath* it while still visible to the accessibility tree
 * and still in the tab order. Tabbing to a control you cannot see or click is a
 * WCAG 2.4.7/1.3.2 problem, and the button also read as "open chat" while the
 * chat was already open. It stays mounted rather than unmounting so Radix can
 * still return focus to it on close.
 *
 * The bot's state here is derived, never decorative: `attention` while the
 * pointer or keyboard focus is on it, `wake` for 280ms after a press, otherwise
 * `minimized`. Hover state is tracked in React rather than done in CSS because
 * the same value drives the hover bubble, and duplicating the condition in two
 * places is how the two drift apart.
 */
function Launcher({
  obscured,
  nudge,
  onDismissNudge,
}: {
  obscured: boolean;
  /** A line the bot wants to say, or null. See hooks/use-bot-nudge.ts. */
  nudge: string | null;
  onDismissNudge: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [waking, setWaking] = useState(false);
  // Proximity is only measured while the widget is actually on screen and the
  // panel is shut.
  const { near, look } = useBotLook({ ref: wrapRef, active: !obscured });
  /** Either the pointer is on it, or it is on its way. */
  const hot = hovering || near;

  // 280ms, inside the brief's 200–400ms window. Cleared on unmount so a fast
  // click-then-navigate cannot leave a timer running.
  useEffect(() => {
    if (!waking) return;
    const t = setTimeout(() => setWaking(false), 280);
    return () => clearTimeout(t);
  }, [waking]);

  const state: BotState = waking ? "wake" : hot ? "attention" : "minimized";
  // The bubble shows a nudge if there is one, otherwise the hover line. The
  // nudge wins: it is the more specific thing to say.
  const bubble = nudge ?? (hovering ? BOT_NUDGES.hover : null);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "fixed z-[90] flex flex-col items-end gap-2.5",
        // `max()` so the widget clears the home indicator on a notched phone
        // rather than sitting under it. Same for the right edge, which is where
        // the cutout sits in landscape.
        "bottom-[max(1.25rem,env(safe-area-inset-bottom))]",
        "right-[max(1.25rem,env(safe-area-inset-right))]",
        "md:right-6 md:bottom-6",
        obscured && "pointer-events-none opacity-0",
      )}
    >
      {/* Bubble. Not a live region: it is unprompted chatter, and announcing it
          would interrupt a screen-reader user mid-sentence. The dismiss control
          is a real button so it is reachable if they do want to clear it. */}
      {bubble ? (
        <div className="flex max-w-[15rem] items-start gap-2 border-2 border-vb-ink bg-vb-ink px-3 py-2 text-vb-on-ink shadow-vb-xs">
          <p className="text-[0.78rem] leading-snug">{bubble}</p>
          {nudge ? (
            <button
              type="button"
              onClick={onDismissNudge}
              aria-label={BOT_NUDGES.dismissLabel}
              className="-mr-1 -mt-0.5 shrink-0 px-1 py-0.5 font-mono text-[0.7rem] text-vb-on-ink-muted transition-colors hover:text-vb-on-ink"
            >
              &times;
            </button>
          ) : null}
        </div>
      ) : null}

      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={CHAT.launcherLabel}
          aria-hidden={obscured || undefined}
          tabIndex={obscured ? -1 : undefined}
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
          onPointerDown={() => setWaking(true)}
          className="vb-press group/bot relative flex flex-col items-end gap-1.5"
        >
          <span className="flex items-center gap-2 border-2 border-vb-ink bg-vb-ink px-3 py-2 font-mono text-[0.68rem] font-medium tracking-[0.12em] text-vb-on-ink uppercase shadow-vb-xs">
            {CHAT.launcherLabel}
          </span>

          <span className="relative block">
            <VeniaroBot state={state} look={look} className="size-11 sm:size-12" />
            {/* Notification dot. Bound to "the bot has something to say" —
                there is no unread count, and inventing one would be the same
                dark pattern as a fake badge on an app icon. */}
            {nudge ? (
              <span
                aria-hidden
                className="absolute -top-0.5 -right-0.5 block size-3 border-2 border-vb-ink bg-vb-lime"
              />
            ) : null}
          </span>
        </button>
      </Dialog.Trigger>
    </div>
  );
}

/** Ink bar across the top of the panel: avatar, title, status, reset, close. */
function PanelHeader({
  onReset,
  hasThread,
  botState,
  connected,
}: {
  onReset: () => void;
  hasThread: boolean;
  botState: BotState;
  /** False once the route has reported that the backend is absent. */
  connected: boolean;
}) {
  return (
    <div className="flex shrink-0 items-center gap-3 border-b-2 border-vb-ink bg-vb-ink px-4 py-3 text-vb-on-ink">
      {/* The same character as the launcher that opened the panel — that
          continuity is most of what stops this reading as a bolted-on widget.
          Its palette is pinned in CSS, so sitting on ink does not invert it. */}
      <VeniaroBot state={botState} className="size-7 shrink-0" />
      <div className="min-w-0 flex-1">
        <Dialog.Title className="font-mono text-[0.75rem] font-medium tracking-[0.14em] uppercase">
          {CHAT.title}
        </Dialog.Title>
        {/* "Online" is a claim, so it is only made when the route has not told
            us the backend is missing. The dot is lime when connected and muted
            when not — but the word carries it too, because colour alone is not
            a status (WCAG 1.4.1). */}
        <p className="mt-1 flex items-center gap-1.5 font-mono text-[0.62rem] tracking-[0.1em] text-vb-on-ink-muted uppercase">
          <span
            aria-hidden
            className={cn(
              "block size-1.5 shrink-0",
              connected ? "bg-vb-lime" : "bg-vb-on-ink-muted",
            )}
          />
          {connected ? CHAT.statusOnline : CHAT.statusOffline}
        </p>
      </div>

      {hasThread ? (
        <button
          type="button"
          onClick={onReset}
          // py-3, not py-1.5: at 0.62rem this was a ~26px tap target sitting
          // right next to the close button.
          className="shrink-0 border-2 border-vb-on-ink px-3 py-3 font-mono text-[0.62rem] tracking-[0.1em] uppercase transition-colors duration-[var(--vb-dur-fast)] hover:bg-vb-on-ink hover:text-vb-ink"
        >
          New
        </button>
      ) : null}

      <Dialog.Close
        aria-label={CHAT.closeLabel}
        className="grid size-11 shrink-0 place-items-center border-2 border-vb-on-ink transition-colors duration-[var(--vb-dur-fast)] hover:bg-vb-on-ink hover:text-vb-ink"
      >
        <span aria-hidden className="relative block size-[13px]">
          <span className="absolute top-1/2 left-0 block h-[2px] w-full rotate-45 bg-current" />
          <span className="absolute top-1/2 left-0 block h-[2px] w-full -rotate-45 bg-current" />
        </span>
      </Dialog.Close>
    </div>
  );
}

/**
 * Opening message. Always rendered, never as a fake "typing" animation — it is
 * static copy, so it should appear like static copy.
 */
function Greeting() {
  return (
    <div className="border-2 border-vb-ink bg-vb-paper p-3.5 shadow-vb-xs">
      <p className="font-mono text-[0.62rem] tracking-[0.12em] text-vb-muted uppercase">
        {CHAT.roleLabels.assistant}
      </p>
      <p className="mt-2 text-vb-small leading-relaxed text-vb-body">
        {CHAT.greeting}
      </p>
    </div>
  );
}

/**
 * One turn. The visitor's words are an ink block, the assistant's a paper block
 * — the same inversion the rest of the system uses to mark whose voice it is,
 * rather than two tinted bubbles.
 */
function Bubble({ turn, active = false }: { turn: ChatTurn; active?: boolean }) {
  const isUser = turn.role === "user";
  return (
    <div className={cn("mt-3.5 flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[88%] border-2 border-vb-ink p-3.5",
          isUser
            ? "bg-vb-ink text-vb-on-ink"
            : "bg-vb-paper text-vb-body shadow-vb-xs",
        )}
      >
        <p
          className={cn(
            "flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.12em] uppercase",
            isUser ? "text-vb-on-ink-muted" : "text-vb-muted",
          )}
        >
          {/* The assistant's turns are signed with the face; the visitor's are
              not. `active` is true only for the reply currently in its
              `responding` beat — see the beat sequence in ChatSurface. */}
          {isUser ? null : (
            <VeniaroBot
              state={active ? "responding" : "idle"}
              className="size-5 shrink-0"
            />
          )}
          {isUser ? CHAT.roleLabels.user : CHAT.roleLabels.assistant}
        </p>
        {/* Plain text only. See the file header. */}
        <p className="mt-2 text-vb-small leading-relaxed break-words whitespace-pre-wrap">
          {turn.content}
        </p>
      </div>
    </div>
  );
}

/**
 * Waiting state. Three squares fading in sequence — a state indicator, which
 * the brief allows, unlike decorative looping motion. CSS animation rather than
 * framer-motion so `motion-reduce` can switch it off outright.
 */
function Thinking() {
  return (
    <div className="mt-3.5 inline-flex items-center gap-2.5 border-2 border-vb-ink bg-vb-paper px-3.5 py-3">
      <span className="sr-only">{CHAT.thinkingLabel}</span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className="block size-2 animate-pulse bg-vb-ink motion-reduce:animate-none"
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
      <span className="font-mono text-[0.62rem] tracking-[0.12em] text-vb-muted uppercase">
        {CHAT.thinkingLabel}
      </span>
    </div>
  );
}

/**
 * A failed turn. The accent border marks it without adding a colour to the
 * palette, and the retry sends the same message again so nothing is retyped.
 */
function ErrorRow({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="mt-3.5 border-2 border-vb-accent bg-vb-paper p-3.5">
      <p className="font-mono text-[0.62rem] tracking-[0.12em] text-vb-accent uppercase">
        Not sent
      </p>
      <p className="mt-2 text-vb-small leading-relaxed text-vb-body">{message}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onRetry}
          className="vb-press border-2 border-vb-ink bg-vb-paper px-3 py-2 font-mono text-[0.65rem] tracking-[0.1em] uppercase shadow-vb-xs"
        >
          Try again
        </button>
        <a
          href={CHAT.fallbacks.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="vb-link font-mono text-[0.65rem] tracking-[0.1em] uppercase"
        >
          {CHAT.fallbacks.whatsappLabel}
        </a>
      </div>
    </div>
  );
}

/**
 * Shown when the route reports no backend. This is the honest branch: rather
 * than a canned "assistant" reply that would be Veniaro answering in an AI's
 * voice, it says the assistant is not live and hands over three real ways to
 * reach a person.
 */
function OfflineNotice() {
  return (
    <div className="border-2 border-vb-ink bg-vb-paper-2 p-4">
      <p className="font-mono text-[0.62rem] tracking-[0.12em] text-vb-muted uppercase">
        Status
      </p>
      <p className="mt-2 font-semibold text-vb-ink">{CHAT.offline.heading}</p>
      <p className="mt-2 text-vb-small leading-relaxed text-vb-body">
        {CHAT.offline.body}
      </p>

      <div className="mt-4 grid gap-2.5">
        <a
          href={CHAT.fallbacks.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="vb-press flex items-center justify-between border-2 border-vb-ink bg-vb-paper px-3.5 py-3 font-mono text-[0.68rem] tracking-[0.1em] uppercase shadow-vb-xs"
        >
          {CHAT.fallbacks.whatsappLabel}
          <span aria-hidden>&rarr;</span>
        </a>
        <Dialog.Close asChild>
          <Link
            href={CHAT.fallbacks.formHref}
            className="vb-press flex items-center justify-between border-2 border-vb-ink bg-vb-paper px-3.5 py-3 font-mono text-[0.68rem] tracking-[0.1em] uppercase shadow-vb-xs"
          >
            {CHAT.fallbacks.formLabel}
            <span aria-hidden>&rarr;</span>
          </Link>
        </Dialog.Close>
        <a
          href={CHAT.fallbacks.emailHref}
          className="vb-link px-0.5 py-1 font-mono text-[0.68rem] tracking-[0.06em] lowercase"
        >
          {CHAT.fallbacks.emailLabel}
        </a>
      </div>
    </div>
  );
}

/**
 * Quick actions before the first message, then whatever follow-ups the agent
 * offers. Renders nothing when there is nothing to offer, so the panel does not
 * reserve empty space.
 */
function Chips({
  items,
  disabled,
  onPick,
}: {
  items: readonly string[];
  disabled: boolean;
  onPick: (text: string) => void;
}) {
  if (items.length === 0) return null;

  return (
    <div className="flex shrink-0 flex-wrap gap-2 border-t-2 border-vb-ink px-4 py-3">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          disabled={disabled}
          onClick={() => onPick(item)}
          className={cn(
            "vb-press border-2 border-vb-ink bg-vb-paper px-3 py-3",
            "font-mono text-[0.65rem] font-medium tracking-[0.1em] text-vb-ink uppercase",
            "hover:bg-vb-paper-2 disabled:pointer-events-none disabled:opacity-45",
          )}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

/**
 * Composer. Enter sends, Shift+Enter breaks the line — the convention people
 * already have in every other chat surface. The counter only appears near the
 * cap, so it is a warning rather than a permanent piece of chrome.
 */
function Composer({
  value,
  onChange,
  onSubmit,
  disabled,
  sending,
}: {
  value: string;
  onChange: (next: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  sending: boolean;
}) {
  const remaining = CHAT_LIMITS.maxMessageChars - value.length;
  const showCount = remaining <= CHAT_LIMITS.maxMessageChars * 0.2;

  return (
    <div className="shrink-0 border-t-2 border-vb-ink pb-[env(safe-area-inset-bottom)] md:pb-0">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        className="flex items-end gap-2 p-3"
      >
        <label htmlFor="veniaro-ai-input" className="sr-only">
          Message {CHAT.name}
        </label>
        <textarea
          id="veniaro-ai-input"
          value={value}
          rows={2}
          disabled={disabled}
          maxLength={CHAT_LIMITS.maxMessageChars}
          placeholder={disabled ? "" : CHAT.composerPlaceholder}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSubmit();
            }
          }}
          className={cn(
            "min-h-[3.25rem] w-full resize-none border-2 border-vb-ink bg-vb-paper px-3 py-2.5",
            "font-sans text-vb-small text-vb-ink placeholder:text-vb-muted",
            "outline-none transition-shadow duration-[var(--vb-dur-fast)]",
            "focus:shadow-vb-xs disabled:opacity-50",
          )}
        />
        <button
          type="submit"
          disabled={disabled || sending || value.trim().length === 0}
          className={cn(
            "vb-press shrink-0 border-2 border-vb-ink bg-vb-ink px-3.5 py-4 text-vb-on-ink",
            "font-mono text-[0.65rem] font-medium tracking-[0.1em] uppercase shadow-vb-accent",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          {sending ? "…" : CHAT.sendLabel}
        </button>
      </form>

      <div className="flex items-baseline justify-between gap-3 px-3 pb-3">
        <p className="font-mono text-[0.6rem] leading-relaxed tracking-[0.04em] text-vb-muted">
          {CHAT.disclaimer}
        </p>
        {showCount ? (
          <p
            aria-hidden
            className={cn(
              "shrink-0 font-mono text-[0.6rem] tracking-[0.08em]",
              remaining <= 0 ? "text-vb-accent" : "text-vb-muted",
            )}
          >
            {remaining}
          </p>
        ) : null}
      </div>
    </div>
  );
}
