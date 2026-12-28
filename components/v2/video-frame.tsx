"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { VideoAsset } from "@/constants/media";
import { cn } from "@/lib/utils";

/**
 * Click-to-play video frame.
 *
 * The brief is explicit that large videos must not autoload on every page, so
 * nothing is fetched until the visitor presses play: the frame renders the
 * generated poster via next/image and the <video> element carries
 * `preload="none"`. Intrinsic width/height come from the asset manifest, so the
 * box reserves its space and contributes no layout shift.
 *
 * Once playing, native controls take over — a custom control bar would be more
 * chrome to maintain and worse for keyboard and screen-reader users.
 */
export function VideoFrame({
  asset,
  className,
  /** Show the mono caption strip under the video. */
  caption = true,
}: {
  asset: VideoAsset;
  className?: string;
  caption?: boolean;
}) {
  const [activated, setActivated] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function play() {
    setActivated(true);
    // The element exists on the next paint; play() there so the gesture is
    // still considered user-initiated by the browser.
    requestAnimationFrame(() => {
      const el = videoRef.current;
      if (!el) return;
      // The poster button unmounts on this state change, so focus falls back to
      // <body> — a keyboard visitor who just pressed play would have to tab
      // from the top of the document to reach the controls they asked for.
      // `<video controls>` is focusable, so move focus onto it. `preventScroll`
      // because the frame is already in view; scrolling it again would jump the
      // page under a visitor who used the mouse.
      el.focus({ preventScroll: true });
      // `play()` rejects on the autoplay policy or an unsupported codec. Native
      // controls still work in both cases, so swallow it rather than leaving an
      // unhandled rejection in the console.
      void el.play().catch(() => {});
    });
  }

  return (
    <figure className={cn("vb-frame-sm flex flex-col", className)}>
      <div className="relative bg-vb-ink-2">
        {/* Aspect box from the asset's intrinsic ratio. */}
        <div style={{ aspectRatio: `${asset.width} / ${asset.height}` }} />

        {activated ? (
          <video
            ref={videoRef}
            src={asset.src}
            poster={asset.poster}
            controls
            playsInline
            preload="none"
            className="absolute inset-0 size-full object-cover"
          >
            {/* Captions, when a WebVTT file exists for the asset. `default` so
                they are on rather than buried in the native controls menu —
                these are short product clips whose voiceover carries the whole
                message. Nothing is emitted while `captions` is undefined; see
                the field's note in constants/media.ts. */}
            {asset.captions ? (
              <track
                kind="captions"
                src={asset.captions}
                srcLang="en"
                label="English"
                default
              />
            ) : null}
          </video>
        ) : (
          <button
            type="button"
            onClick={play}
            aria-label={`Play video: ${asset.label}`}
            className="group/play absolute inset-0 size-full cursor-pointer"
          >
            <Image
              src={asset.poster}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
            {/* Drawn play affordance — a bordered square with a solid triangle,
                so it belongs to the border system rather than an icon set.

                Not `vb-press`: the pointer is over the whole poster, not this
                4rem square, so the lift has to come from `group-hover/play`.
                Combining the two meant two competing `transform` declarations
                on one element, and a bare `transition-transform` that replaced
                `.vb-press`'s shorthand — the shadow stopped easing and the
                duration silently became Tailwind's 150ms. Spelled out here. */}
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center border-2 border-vb-ink bg-vb-paper shadow-vb-sm transition-[transform,box-shadow] duration-[var(--vb-dur-fast)] ease-vb-snap group-hover/play:-translate-x-0.5 group-hover/play:-translate-y-0.5 group-hover/play:shadow-vb-lg group-active/play:translate-x-1 group-active/play:translate-y-1 group-active/play:shadow-none">
                <span
                  aria-hidden
                  className="ml-1 block size-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-vb-ink"
                />
              </span>
            </span>
          </button>
        )}
      </div>

      {caption ? (
        <figcaption className="flex items-center justify-between gap-4 border-t-2 border-vb-ink px-4 py-3">
          <span className="vb-label text-vb-ink">{asset.label}</span>
          <span className="vb-label">{asset.duration}s</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
