"use client";

import { useRef, useState } from "react";
import { m } from "framer-motion";
import { Pause, Play, Volume2, VolumeX, Sparkles } from "lucide-react";
import { EASE_VN } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

type PlayState = "idle" | "loading" | "playing" | "error";

interface UgcHeroProps {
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
  /** Headline chip rendered top-left ("AI UGC Ad"). */
  badge?: string;
  /** Accent tone for the gradient ring. */
  tone?: "violet" | "blue" | "indigo";
  /** Use a wide, dominant aspect (the section's hero video). */
  featured?: boolean;
}

/**
 * Hero-grade UGC video tile. Larger than the compact UGC card — occupies
 * nearly all of its container, with a layered gradient ring, soft glow on
 * hover, and a single primary Play/Pause control. The video is only
 * mounted after first user click so we don't ship a heavy MP4 unless
 * the visitor actually wants to watch.
 */
export function UgcHero({
  src,
  title,
  handle,
  duration,
  poster,
  badge = "AI UGC Ad",
  tone = "violet",
  featured = false,
}: UgcHeroProps) {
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

  const ringFrom =
    tone === "blue"
      ? "from-blue-500/30"
      : tone === "indigo"
        ? "from-indigo-500/30"
        : "from-violet-500/30";
  const ringTo =
    tone === "blue"
      ? "to-cyan-500/20"
      : tone === "indigo"
        ? "to-violet-500/20"
        : "to-blue-500/20";

  return (
    <m.div
      whileHover={reduce ? undefined : { y: -2 }}
      transition={{ duration: 0.4, ease: EASE_VN }}
      className={
        "group/ugc relative w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface shadow-[var(--vn-shadow-card)] transition-shadow duration-500 ease-vn hover:shadow-[0_30px_80px_-30px_rgba(139,92,246,0.55)] " +
        (featured ? "aspect-[9/16] max-w-sm mx-auto" : "aspect-[3/4]")
      }
    >
      {/* Subtle ambient gradient ring (visible at rest, intensified on hover) */}
      <div
        aria-hidden
        className={
          "pointer-events-none absolute -inset-px rounded-[inherit] bg-gradient-to-br opacity-50 transition-opacity duration-500 ease-vn group-hover/ugc:opacity-100 " +
          ringFrom +
          " " +
          ringTo
        }
      />

      {/* Hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-vn group-hover/ugc:opacity-100"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 40%, rgba(139,92,246,0.28), transparent 70%)",
        }}
      />

      {/* The video surface — fills the entire card */}
      <button
        type="button"
        onClick={handlePlay}
        disabled={isLoading}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
        data-cursor="hover"
        className="absolute inset-0 z-[1] grid cursor-pointer place-items-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-bright/70 disabled:cursor-wait"
      >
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
              "absolute inset-0 size-full object-cover transition-opacity duration-500 ease-vn " +
              (isPlaying || isLoading ? "opacity-100" : "opacity-95")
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
            "absolute inset-0 grid place-items-center bg-gradient-to-br from-violet-600/40 via-black/40 to-blue-700/45 transition-opacity duration-500 ease-vn " +
            (isPlaying && !isLoading
              ? "opacity-0 group-hover/ugc:opacity-100"
              : "opacity-100")
          }
        >
          {isLoading ? (
            <m.span
              aria-hidden
              className="block size-10 rounded-full border-2 border-white/30 border-t-white"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
            />
          ) : (
            <m.span
              aria-hidden
              initial={false}
              animate={
                reduce
                  ? undefined
                  : isPlaying
                    ? { scale: 1 }
                    : { scale: [1, 1.05, 1] }
              }
              transition={{
                duration: 2.4,
                repeat: isPlaying ? 0 : Infinity,
                ease: "easeInOut",
              }}
              className="grid size-16 place-items-center rounded-full border border-white/30 bg-black/35 text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-300 ease-vn group-hover/ugc:scale-110"
            >
              {isPlaying ? (
                <Pause className="size-6" fill="currentColor" strokeWidth={1.5} />
              ) : (
                <Play
                  className="size-6 translate-x-[2px]"
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              )}
            </m.span>
          )}
        </span>
      </button>

      {/* Top-left badge */}
      <span className="pointer-events-none absolute left-3 top-3 z-[2] inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white backdrop-blur">
        <Sparkles className="size-3 text-violet-bright" strokeWidth={1.8} />
        {badge}
      </span>

      {/* Duration tag — top right */}
      <span className="pointer-events-none absolute right-3 top-3 z-[2] rounded-md border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/90 backdrop-blur">
        {duration}
      </span>

      {/* Bottom meta strip */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
        <div className="min-w-0">
          <p className="truncate text-[0.92rem] font-semibold text-white">
            {title}
          </p>
          <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/70">
            {handle}
          </p>
        </div>

        {isPlaying && (
          <m.button
            type="button"
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE_VN }}
            onClick={toggleMute}
            aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
            data-cursor="hover"
            className="pointer-events-auto grid size-9 shrink-0 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
          >
            {muted ? (
              <VolumeX className="size-4" strokeWidth={1.8} />
            ) : (
              <Volume2 className="size-4" strokeWidth={1.8} />
            )}
          </m.button>
        )}
      </div>

      {/* sr-only pause shortcut when playing */}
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
    </m.div>
  );
}
