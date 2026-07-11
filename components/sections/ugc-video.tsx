"use client";

import { useRef, useState } from "react";
import { m } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { EASE_VN } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

type PlayState = "idle" | "loading" | "playing" | "error";

interface UgcVideoProps {
  /** Path under /public. */
  src: string;
  /** Two-line title shown in the card. */
  title: string;
  /** Creator handle, e.g. "@aria.creates". */
  handle: string;
  /** Duration label, e.g. "0:18". */
  duration: string;
  /** Optional poster image. When omitted, browser shows the first frame. */
  poster?: string;
}

/**
 * UGC video card — premium play/pause tile that lazy-loads its MP4 only after
 * the first user click. Optimised for high-bitrate source files (Higgsfield
 * 4K/60fps): we never set preload, autoplay, or inline play; the video
 * element is mounted on first click, then kept for instant replays. A
 * shimmer + Play affordance sits on the cover image; the controls row
 * (Play/Pause + Mute) appears once the video starts.
 */
export function UgcVideo({
  src,
  title,
  handle,
  duration,
  poster,
}: UgcVideoProps) {
  const reduce = usePrefersReducedMotion();
  const [state, setState] = useState<PlayState>("idle");
  const [mounted, setMounted] = useState(false);
  const [muted, setMuted] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);

  async function handlePlay() {
    if (state === "playing") {
      videoRef.current?.pause();
      return;
    }
    if (!mounted) setMounted(true);
    setState("loading");
    // Wait one tick so React mounts the <video> and the browser sees src.
    await Promise.resolve();
    const el = videoRef.current;
    if (!el) {
      setState("error");
      return;
    }
    el.currentTime = 0;
    try {
      await el.play();
      setState("playing");
    } catch {
      setState("error");
    }
  }

  function handlePause() {
    videoRef.current?.pause();
  }

  function toggleMute(e: React.MouseEvent) {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  }

  const isPlaying = state === "playing";
  const isLoading = state === "loading";

  return (
    <div className="group/ugc relative flex items-center gap-3 overflow-hidden rounded-xl border border-border bg-gradient-to-br from-violet-500/15 via-transparent to-blue-500/10 p-3">
      {/* Cover / video surface */}
      <button
        type="button"
        onClick={handlePlay}
        disabled={isLoading}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
        data-cursor="hover"
        className="relative grid size-12 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-lg border border-white/10 bg-black/40 text-white backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-bright/70 disabled:cursor-wait"
      >
        {/* When mounted, render the actual <video> as a background layer. */}
        {mounted && (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted={muted}
            playsInline
            preload="none"
            aria-hidden
            className={
              "absolute inset-0 size-full object-cover transition-opacity duration-300 " +
              (isPlaying || isLoading ? "opacity-100" : "opacity-90")
            }
            onPlay={() => setState("playing")}
            onPause={() => setState("idle")}
            onEnded={() => setState("idle")}
            onError={() => setState("error")}
            onWaiting={() => setState("loading")}
            onPlaying={() => setState("playing")}
          />
        )}

        {/* Cover / play affordance — sits over the video until playing. */}
        <span
          aria-hidden
          className={
            "absolute inset-0 grid place-items-center bg-gradient-to-br from-violet-600/40 via-black/30 to-blue-600/40 transition-opacity duration-300 " +
            (isPlaying && !isLoading ? "opacity-0 group-hover/ugc:opacity-100" : "opacity-100")
          }
        >
          {isLoading ? (
            <m.span
              aria-hidden
              className="block size-7 rounded-full border-2 border-white/30 border-t-white"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
            />
          ) : isPlaying ? (
            <Pause className="size-4" fill="currentColor" strokeWidth={1.5} />
          ) : (
            <Play
              className="size-4 translate-x-[1px]"
              fill="currentColor"
              strokeWidth={1.5}
            />
          )}
        </span>
      </button>

      {/* Meta */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[0.82rem] font-medium text-heading">
          {title}
        </p>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
          {handle} · {duration}
        </p>
      </div>

      {/* Mute / Pause hover controls — only when playing. */}
      {isPlaying && (
        <m.button
          type="button"
          initial={reduce ? false : { opacity: 0, x: 4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, ease: EASE_VN }}
          onClick={toggleMute}
          aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
          data-cursor="hover"
          className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-surface/70 text-foreground backdrop-blur transition-colors hover:bg-surface"
        >
          {muted ? (
            <VolumeX className="size-3.5" strokeWidth={1.8} />
          ) : (
            <Volume2 className="size-3.5" strokeWidth={1.8} />
          )}
        </m.button>
      )}

      {/* Helper: when playing, an outside click on the meta column should
         pause. We don't bind on the meta — keep clicks transparent so the
         long text is selectable — but the inline Pause control already
         covers power users. */}
      {isPlaying && (
        <button
          type="button"
          onClick={handlePause}
          aria-label={`Pause ${title}`}
          data-cursor="hover"
          className="sr-only"
        >
          Pause
        </button>
      )}
    </div>
  );
}
