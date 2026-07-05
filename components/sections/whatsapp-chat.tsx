"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useInView } from "framer-motion";
import { Check, Phone, Video } from "lucide-react";
import { WHATSAPP_CHAT } from "@/constants/content";
import { EASE_VN } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

/**
 * Animated WhatsApp conversation inside a phone frame. Messages arrive one at
 * a time once the phone scrolls into view, with a typing indicator before each
 * agent reply. Under reduced motion the full thread renders instantly.
 */
export function WhatsappChat() {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setCount(WHATSAPP_CHAT.length);
      return;
    }
    if (count >= WHATSAPP_CHAT.length) return;

    const next = WHATSAPP_CHAT[count];
    // Show a typing indicator before the agent's replies.
    const showTyping = next.from === "bot";
    setTyping(showTyping);
    const delay = showTyping ? 1150 : 750;
    const id = setTimeout(() => {
      setTyping(false);
      setCount((c) => c + 1);
    }, delay);
    return () => clearTimeout(id);
  }, [inView, count, reduce]);

  const shown = WHATSAPP_CHAT.slice(0, count);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[300px]">
      <div
        aria-hidden
        className="vn-glow absolute inset-4 opacity-70"
        style={{ ["--vn-accent" as string]: "var(--vn-indigo)" }}
      />
      <div className="relative rounded-[2.4rem] border border-border bg-surface p-2.5 shadow-[var(--vn-shadow-lift)]">
        {/* notch */}
        <div className="absolute left-1/2 top-2.5 z-10 h-5 w-28 -translate-x-1/2 rounded-b-2xl bg-surface" />
        <div className="overflow-hidden rounded-[2rem] border border-border bg-background">
          {/* chat header */}
          <div className="flex items-center gap-3 bg-surface-2 px-4 pb-3 pt-7">
            <span className="grid size-9 place-items-center rounded-full bg-[image:var(--vn-grad-brand)] font-display text-sm font-semibold text-white">
              V
            </span>
            <div className="flex-1">
              <p className="text-[0.82rem] font-medium text-heading">Veniaro AI</p>
              <p className="text-[0.62rem] text-success">online</p>
            </div>
            <Video className="size-4 text-muted" strokeWidth={1.8} />
            <Phone className="size-4 text-muted" strokeWidth={1.8} />
          </div>

          {/* messages */}
          <div className="flex h-[360px] flex-col gap-2 overflow-hidden px-3 py-4">
            {shown.map((msg, idx) => {
              const bot = msg.from === "bot";
              return (
                <m.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35, ease: EASE_VN }}
                  className={bot ? "flex justify-end" : "flex justify-start"}
                >
                  <span
                    className={
                      "max-w-[82%] rounded-2xl px-3 py-2 text-[0.78rem] leading-relaxed " +
                      (bot
                        ? "rounded-br-sm text-white"
                        : "rounded-bl-sm border border-border bg-surface-2 text-foreground")
                    }
                    style={
                      bot
                        ? {
                            background:
                              "color-mix(in srgb, var(--vn-success) 26%, var(--vn-surface-1))",
                            borderColor:
                              "color-mix(in srgb, var(--vn-success) 40%, transparent)",
                            borderWidth: 1,
                          }
                        : undefined
                    }
                  >
                    {msg.text}
                    {bot && (
                      <Check className="ml-1 inline size-3 -translate-y-px text-success" />
                    )}
                  </span>
                </m.div>
              );
            })}

            <AnimatePresence>
              {typing && (
                <m.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-end"
                >
                  <span className="flex items-center gap-1 rounded-2xl rounded-br-sm border border-border bg-surface-2 px-3 py-2.5">
                    {[0, 1, 2].map((n) => (
                      <m.span
                        key={n}
                        className="size-1.5 rounded-full bg-muted"
                        animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          delay: n * 0.15,
                        }}
                      />
                    ))}
                  </span>
                </m.div>
              )}
            </AnimatePresence>
          </div>

          {/* input bar */}
          <div className="flex items-center gap-2 border-t border-border bg-surface-2 px-3 py-2.5">
            <span className="flex-1 rounded-full border border-border bg-background px-3 py-1.5 text-[0.7rem] text-faint">
              Message
            </span>
            <span className="grid size-7 place-items-center rounded-full bg-[image:var(--vn-grad-brand)]">
              <Check className="size-3.5 text-white" strokeWidth={2.5} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
