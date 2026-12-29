"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { RobotMascot, type RobotState } from "./robot-mascot";
import styles from "./launcher.module.css";

const ChatPanel = dynamic(() => import("./chat-panel"), {
  ssr: false,
  loading: ({ error, retry }) => error ? (
    <button className={styles.loading} type="button" onClick={retry}>Retry opening chat</button>
  ) : <span role="status" className={styles.loading}>Opening Veniaro AI…</span>,
});

const greeting = "Hey! I'm Veniaro AI. Building something? I can help.";
const welcome = "Need help with a website, app or automation?";
const automation = "Want to automate repetitive work? Tell me about your business.";
const hints: Record<string, string> = {
  websites: "Planning a new website? I can help you explore your options.",
  apps: "Have an app idea? Let's figure out what you need.",
  automation, whatsapp: automation, voice: automation,
  contact: "Not sure where to start? I can help you prepare your project requirements.",
};
const hintKey = "veniaro:assistant-hint";

function rememberHint() {
  try {
    localStorage.setItem(hintKey, String(Date.now()));
  } catch { /* Storage can be disabled. The mounted widget still remembers. */ }
}

function currentHint() {
  const section = document.elementFromPoint(innerWidth / 2, innerHeight * .45)?.closest("section");
  return hints[section?.id ?? ""];
}

function useGreeting(enabled: boolean) {
  const [hint, setHint] = useState("");
  const [peeking, setPeeking] = useState(false);
  useEffect(() => {
    if (!enabled) return;

    let start: number;
    let reveal: number;
    let finish: number;
    let dwell: number;
    let firstShown = false;
    const available = () => !document.hidden &&
      !document.querySelector("dialog[open], [role=dialog], form:focus-within, [data-hide-hint]");
    function show(text: string) {
      firstShown = true;
      setHint(text);
      setPeeking(true);
      rememberHint();
      reveal = window.setTimeout(() => setPeeking(false), 1300);
      finish = window.setTimeout(() => setHint(""), 9400);
    }
    // After a general welcome allow one contextual follow-up, only after
    // a full minute and an uninterrupted stay on a service section.
    function checkSection() {
      window.clearTimeout(dwell);
      dwell = window.setTimeout(() => {
        const text = currentHint();
        if (text && available()) {
          show(text);
          window.removeEventListener("scroll", checkSection);
        }
      }, 12000);
    }
    function schedule() {
      window.clearTimeout(start);
      if (document.hidden || firstShown) return;
      start = window.setTimeout(() => {
        if (!available()) return;
        const text = currentHint();
        show(text ?? welcome);
        if (!text) start = window.setTimeout(() => {
          window.addEventListener("scroll", checkSection, { passive: true });
          checkSection();
        }, 60000);
      }, 10000);
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("scroll", checkSection);
      [start, reveal, finish, dwell].forEach(timer => window.clearTimeout(timer));
    };
  }, [enabled]);
  return { hint: enabled ? hint : "", peeking: enabled && peeking };
}

// Prefer the full launcher. Tuck the robot into the gutter or shift it up
// when a control would otherwise sit under the button.
function usePlacement() {
  const dock = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = dock.current!;
    const controls = new Set<Element>();
    let frame = 0;
    function place() {
      frame = 0;
      const desktop = innerWidth >= 1024;
      const edge = parseFloat(getComputedStyle(node).bottom);
      const bounds = Array.from(controls, el => el.getBoundingClientRect());
      const blocked = (width: number, height: number, lift: number) => {
        const bottom = innerHeight - edge - lift;
        return bounds.some(r => r.right > innerWidth - width && r.top < bottom && r.bottom > bottom - height);
      };
      // On the hero, float just above the first row of service links.
      const fullLift = [0, 56, 108].find(y =>
        desktop &&
        (y === 0 || scrollY < 80) && !blocked(278, 108, y)
      );
      const compact = typeof fullLift !== "number";
      const lift = compact ? [0, 76].find(y => !blocked(80, 76, y)) : fullLift;
      const beside = blocked(320, 94, (lift ?? 0) + (compact ? 72 : 108));
      const crowded = lift === undefined || (beside && blocked(compact ? 372 : 558, 76, lift));
      const headerHint = !desktop && crowded && scrollY <= 24 && innerHeight >= 540;
      node.toggleAttribute("data-compact", compact);
      node.toggleAttribute("data-obstructed", lift === undefined || headerHint);
      node.toggleAttribute("data-beside", beside);
      node.toggleAttribute("data-hide-hint", crowded && !headerHint);
      node.style.setProperty("--lift", (lift ?? 0) + "px");
      node.toggleAttribute("data-top", scrollY <= 24);
      node.toggleAttribute("data-ready", true);
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(place);
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) controls.add(entry.target);
        else controls.delete(entry.target);
      }
      queue();
    });
    document.querySelectorAll("main :is(button, a, input, select, textarea, summary, video), footer a")
      .forEach(control => observer.observe(control));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  return dock;
}

export function VeniaroAssistant() {
  const [panel, setPanel] = useState<"closed" | "open" | "minimized">("closed");
  const [dismissed, setDismissed] = useState(false);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const hoverTimer = useRef<number | undefined>(undefined);
  const launcher = useRef<HTMLButtonElement>(null);
  const dock = usePlacement();
  useEffect(() => {
    try {
      if (Date.now() - Number(localStorage.getItem(hintKey)) < 7 * 86400000) setDismissed(true);
    } catch { /* Private browsing */ }
  }, []);
  const { hint, peeking } = useGreeting(!dismissed);
  const open = panel === "open";
  let state: RobotState = hover ? "hover" : "idle";
  if (hint) state = peeking ? "peeking" : "greeting";
  const message = hint || (!dismissed && hover ? greeting : "");

  useEffect(() => {
    const visibility = () => setPaused(document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.clearTimeout(hoverTimer.current);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  function dismiss() {
    rememberHint();
    setDismissed(true);
    setHover(false);
  }

  function show() {
    dismiss();
    setPanel("open");
  }

  function hide(end: boolean) {
    setPanel(end ? "closed" : "minimized");
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  }

  return (
    <div data-assistant-paused={paused || undefined}>
      <div
        ref={dock}
        className={styles.dock}
        hidden={open}
        onPointerEnter={event => {
          window.clearTimeout(hoverTimer.current);
          if (event.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => { hoverTimer.current = window.setTimeout(() => setHover(false), 420); }}
        onKeyDown={event => { if (event.key === "Escape") dismiss(); }}
      >
        <button
          ref={launcher}
          type="button"
          aria-label="Ask Veniaro AI"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={show}
          className={styles.launcher}
        >
          <span className={styles.figure}><RobotMascot state={state} /></span>
          <span className={styles.label}>Ask Veniaro AI <ArrowUpRight size={18} aria-hidden /></span>
        </button>
        {message && (
          <div className={styles.hint}>
            <button type="button" onClick={show}>{message}</button>
            <button aria-label="Dismiss greeting" type="button" onClick={() => { dismiss(); launcher.current?.focus(); }}>
              <X aria-hidden size={16} />
            </button>
          </div>
        )}
      </div>
      {panel !== "closed" && <ChatPanel open={open} onHide={hide} />}
    </div>
  );
}
