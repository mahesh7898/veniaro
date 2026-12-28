"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { BOT_NUDGES } from "@/constants/chat";

/**
 * When, if ever, the bot speaks first.
 *
 * The brief asks for a first-visit hello and occasional route-aware lines, and
 * in the same breath says not to interrupt. Those pull against each other, so
 * the resolution is in the timing rather than the copy. The budget is **two
 * bubbles per session, maximum**: one greeting, and one contextual line on a
 * later page. After that the bot is silent until it is spoken to.
 *
 * - The greeting waits 3.5s — after the page has been looked at, still part of
 *   arriving.
 * - A route line waits 12s *and* requires the visitor to have scrolled a fifth
 *   of the page. Reaching a section is not the same as reading it, and firing on
 *   an IntersectionObserver alone means a fast scroller gets spoken to on every
 *   section on the way down.
 * - Opening the panel or dismissing a bubble spends the whole budget. There is
 *   no second attempt.
 *
 * State lives in `sessionStorage`, not `localStorage`: "first visit" here means
 * this visit, and someone returning next week is worth greeting again. It also
 * behaves sanely in a private window, and every access is guarded because
 * Safari throws outright on storage in some privacy modes.
 *
 * Returns `null` when there is nothing to say, which is the normal case.
 */

const GREETED = "veniaro.bot.greeted";
const ROUTE_NUDGED = "veniaro.bot.routeNudged";
const GREETING_DELAY = 3500;
const ROUTE_DELAY = 12000;
const SCROLL_THRESHOLD = 0.2;

function readFlag(key: string): boolean {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    // If we cannot remember what we already said, say nothing.
    return true;
  }
}

function setFlag(key: string) {
  try {
    sessionStorage.setItem(key, "1");
  } catch {
    /* the component's own state still suppresses a repeat on this page */
  }
}

export function useBotNudge({ panelOpen }: { panelOpen: boolean }) {
  const pathname = usePathname();
  const [nudge, setNudge] = useState<string | null>(null);
  /** Set once anything has been said or dismissed on this page. */
  const [quiet, setQuiet] = useState(false);

  const dismiss = useCallback(() => {
    setNudge(null);
    setQuiet(true);
    setFlag(GREETED);
    setFlag(ROUTE_NUDGED);
  }, []);

  // Opening the panel means the visitor got there without prompting; a bubble
  // after that would be talking over them.
  useEffect(() => {
    if (panelOpen) dismiss();
  }, [panelOpen, dismiss]);

  useEffect(() => {
    if (quiet || panelOpen) return;

    const greeted = readFlag(GREETED);
    const routeSpent = readFlag(ROUTE_NUDGED);
    let cancelled = false;
    let timer: number | undefined;

    function show(text: string, flag: string) {
      if (cancelled) return;
      setNudge(text);
      setQuiet(true);
      setFlag(flag);
    }

    if (!greeted) {
      timer = window.setTimeout(
        () => show(BOT_NUDGES.firstVisit, GREETED),
        GREETING_DELAY,
      );
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }

    if (routeSpent) return;

    const line = BOT_NUDGES.byRoute[pathname ?? "/"];
    if (!line) return;

    // Dwell + scroll. `scrollY` is read inside a passive listener and nothing is
    // written from it, so there is no work per frame and no layout thrash.
    let scrolled = false;
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_THRESHOLD) scrolled = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    timer = window.setTimeout(() => {
      if (scrolled) show(line, ROUTE_NUDGED);
    }, ROUTE_DELAY);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname, panelOpen, quiet]);

  return { nudge, dismiss };
}
