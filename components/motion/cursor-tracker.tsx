"use client";

import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

const ringSpring = { stiffness: 560, damping: 32, mass: 0.45 };
const lightSpring = { stiffness: 90, damping: 22, mass: 0.8 };

export function CursorTracker() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  return enabled ? <MouseEffects /> : null;
}

function MouseEffects() {
  const x = useSpring(0, ringSpring);
  const y = useSpring(0, ringSpring);
  // The softer spring lets the light trail the ring without a second listener.
  const lightX = useSpring(0, lightSpring);
  const lightY = useSpring(0, lightSpring);
  const opacity = useMotionValue(0);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const hide = () => opacity.set(0);
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return hide();
      // Start at the pointer on entry instead of flying across the page.
      if (!opacity.get()) {
        x.jump(event.clientX);
        y.jump(event.clientY);
        lightX.jump(event.clientX);
        lightY.jump(event.clientY);
        opacity.set(1);
      } else {
        x.set(event.clientX);
        y.set(event.clientY);
        lightX.set(event.clientX);
        lightY.set(event.clientY);
      }
    };
    const over = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return hide();
      setInteractive(
        event.target instanceof Element &&
          !!event.target.closest('a[href], button:enabled, summary, select, [data-cursor="hover"]'),
      );
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [opacity, x, y, lightX, lightY]);

  return (
    <>
      <m.div
        aria-hidden
        data-cursor-spotlight=""
        className="pointer-events-none fixed top-0 left-0 z-[90] size-[520px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
        style={{
          x: lightX,
          y: lightY,
          opacity,
          background: "radial-gradient(circle, rgba(139,92,246,0.13), rgba(37,99,235,0.07) 40%, transparent 70%)",
        }}
      />
      <m.div
        aria-hidden
        data-cursor-tracker=""
        className="pointer-events-none fixed top-0 left-0 z-[100]"
        style={{ x, y, opacity }}
      >
        <span
          className={cn(
            "block size-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[scale,border-color,background-color,box-shadow] duration-200",
            interactive
              ? "scale-150 border-sky-300 bg-sky-300/10 shadow-[0_0_16px_#60a5fa55]"
              : "border-violet-bright bg-violet/5 shadow-[0_0_10px_#8b5cf655]",
          )}
        />
      </m.div>
    </>
  );
}
