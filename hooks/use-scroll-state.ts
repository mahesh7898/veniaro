"use client";

import { useEffect, useState } from "react";

/**
 * Returns true once the window has scrolled past `threshold` px.
 * Used by the header to swap from transparent to solid.
 *
 * The listener is rAF-coalesced: `window.scrollY` is a layout-dependent read,
 * and a scroll event can fire many times per frame on a trackpad or a smooth
 * scroller. Reading it once per frame keeps the handler off the critical path
 * while still resolving before paint.
 */
export function useScrollState(threshold = 80): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > threshold);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return scrolled;
}
