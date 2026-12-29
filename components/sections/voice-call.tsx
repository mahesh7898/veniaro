"use client";

import { useEffect, useRef, useState } from "react";
import { m, useInView } from "framer-motion";
import { ChevronDown, Pause, Play, VolumeX } from "lucide-react";
import { VOICE_CHAPTERS } from "@/constants/content";
import { EASE_VN } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

const BARS = Array.from({ length: 32 }, (_, i) => i);
const AUDIO_SRC = "/audio/ai-voice-demo.mp3";

type PlayState = "idle" | "loading" | "playing" | "error";

/** Deterministic per-bar heights so SSR and client agree (no Math.random). */
function barHeights(i: number): [number, number] {
  const low = 5 + ((i * 5) % 11);
  const high = 16 + ((i * 13) % 22);
  return [low, high];
}

function fmt(total: number): string {
  const m = Math.floor(total / 60);
  const s = Math.floor(total % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const transcript = VOICE_CHAPTERS.map((chapter) => chapter.text).join(" ");

export function VoiceCall() {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const [seconds, setSeconds] = useState(0);

  const [playState, setPlayState] = useState<PlayState>("idle");
  const [levels, setLevels] = useState<number[]>(() =>
    BARS.map((i) => {
      const [low, high] = barHeights(i);
      return (low + high) / 2;
    }),
  );

  const audioRef = useRef<HTMLAudioElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const errorTimerRef = useRef<number | null>(null);

  // Load Web Audio only when the demo plays in view. Keep the connection
  // across pauses and stop sampling when the waveform is offscreen.
  useEffect(() => {
    if (playState !== "playing" || reduce || !inView) return;
    const audio = audioRef.current;
    if (!audio) return;

    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return; // Browser too old — fall back to idle animation.

    let ctx = audioCtxRef.current;
    if (!ctx) {
      ctx = new AudioCtx();
      audioCtxRef.current = ctx;
    }
    // Some browsers create the context in "suspended" state until a user
    // gesture resumes it. The play() call is itself a gesture, so resume.
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    if (!sourceRef.current) {
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64; // 32 frequency bins, matches BARS length.
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      sourceRef.current = source;
      analyserRef.current = analyser;
    }

    const analyser = analyserRef.current!;
    const bins = new Uint8Array(analyser.frequencyBinCount);
    const step = Math.max(1, Math.floor(analyser.frequencyBinCount / BARS.length));

    const tick = () => {
      analyser.getByteFrequencyData(bins);
      const next = BARS.map((_, i) => {
        const v = bins[i * step] ?? 0;
        // Scale 0–255 → 4–64px bar height so the live waveform uses the
        // full height of its container (h-28).
        return 6 + (v / 255) * 88;
      });
      setLevels(next);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    // Pause/end/error: stop the RAF loop ONLY. Do NOT disconnect the
    // analyser — the source → analyser → destination chain must stay intact
    // across plays, or the second .play() call produces silence. Full
    // teardown happens in the unmount effect below.
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [playState, reduce, inView]);

  // Auto-revert error → idle after a short window.
  useEffect(() => {
    if (playState !== "error") return;
    const id = window.setTimeout(() => setPlayState("idle"), 3000);
    errorTimerRef.current = id;
    return () => {
      window.clearTimeout(id);
      errorTimerRef.current = null;
    };
  }, [playState]);

  // Full unmount cleanup: close the AudioContext so we don't leak it.
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (errorTimerRef.current !== null)
        window.clearTimeout(errorTimerRef.current);
      try {
        sourceRef.current?.disconnect();
      } catch {
        /* noop */
      }
      try {
        analyserRef.current?.disconnect();
      } catch {
        /* noop */
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  async function play(start?: number) {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (start !== undefined) audio.currentTime = start;
      if (audio.paused) {
        setPlayState("loading");
        await audio.play();
      }
    } catch {
      setPlayState("error");
    }
  }

  const isPlaying = playState === "playing";
  const isLoading = playState === "loading";
  // When audio is playing, bars come from the AnalyserNode. Otherwise
  // they animate deterministically (the original behaviour).
  const showLiveWave = isPlaying && !reduce && inView;

  return (
    <div ref={ref} className="relative min-w-0">
      <div aria-hidden className="vn-glow absolute inset-6 opacity-70" />
      <div className="vn-gradient-ring relative rounded-2xl border border-border bg-surface/90 p-4 shadow-[var(--vn-shadow-lift)] backdrop-blur-xl md:p-7">
        <div className="flex items-center gap-3.5">
          <span className="relative grid size-12 place-items-center rounded-full bg-[image:var(--vn-grad-brand)] font-display text-lg font-semibold text-white">
            AI
            <m.span
              aria-hidden
              className="absolute inset-0 rounded-full ring-1 ring-violet-bright/60"
              animate={!showLiveWave ? undefined : { scale: [1, 1.35], opacity: [0.6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          </span>
          <div className="flex-1">
            <p className="font-display text-[0.98rem] font-semibold text-heading">
              Veniaro voice demo
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-success">
              <span className="size-1.5 rounded-full bg-success shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
              {isPlaying ? "Playing" : "English"} · {fmt(seconds)} / 0:36
            </p>
          </div>
        </div>

        {/* waveform — taller, reactive, subtle glow when playing */}
        <div
          className={
            "mt-6 flex h-28 items-center justify-center gap-[3px] rounded-xl border border-border bg-background/50 px-2 sm:gap-1 sm:px-4 transition-shadow duration-500 ease-vn " +
            (isPlaying
              ? "shadow-[inset_0_0_30px_-10px_rgba(139,92,246,0.45),0_0_50px_-12px_rgba(139,92,246,0.35)]"
              : "")
          }
        >
          {BARS.map((i) => {
            const [low, high] = barHeights(i);
            const target = showLiveWave
              ? (levels[i] ?? (low + high) / 2)
              : reduce
                ? (low + high) / 2
                : low;
            return (
              <m.span
                key={i}
                className="w-[3.5px] rounded-full bg-[image:var(--vn-grad-brand)]"
                style={{
                  height: target,
                  boxShadow: isPlaying
                    ? "0 0 8px rgba(139,92,246,0.55), 0 0 18px rgba(99,102,241,0.3)"
                    : "none",
                }}
                animate={
                  showLiveWave || reduce || !inView
                    ? undefined
                    : { height: [low, high, low] }
                }
                transition={{
                  duration: 0.8 + (i % 5) * 0.12,
                  repeat: showLiveWave || reduce || !inView ? 0 : Infinity,
                  ease: "easeInOut",
                  delay: (i % 7) * 0.08,
                }}
              />
            );
          })}
        </div>

        <div className="my-5 flex justify-center">
          <PlayPauseCta
            playState={playState}
            isLoading={isLoading}
            isPlaying={isPlaying}
            onToggle={() => isPlaying ? audioRef.current?.pause() : void play()}
            reduce={reduce}
          />
        </div>

        <ol aria-label="Voice demo chapters" className="divide-y divide-border border-y border-border">
          {VOICE_CHAPTERS.map(({ start, label }, i) => {
            const current = (isPlaying || seconds > 0) && seconds >= start &&
              seconds < (VOICE_CHAPTERS[i + 1]?.start ?? Infinity);
            return (
              <li key={start}>
                <button
                  type="button"
                  disabled={isLoading}
                  aria-current={current ? "true" : undefined}
                  aria-label={`Play ${label} at ${fmt(start)}`}
                  onClick={() => void play(start)}
                  className="flex min-h-11 w-full items-center gap-2 py-2 text-left text-sm text-foreground hover:text-heading aria-current:text-cyan sm:gap-3"
                >
                  <Play aria-hidden className="size-3 shrink-0" fill="currentColor" />
                  {label}
                  <span className="ml-auto font-mono text-xs">{fmt(start)}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <details className="group mt-3">
          <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 text-sm font-medium text-violet-300 hover:text-heading [&::-webkit-details-marker]:hidden">
            Read transcript
            <ChevronDown aria-hidden className="size-4 group-open:rotate-180" />
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-foreground">{transcript}</p>
        </details>

        <audio
          ref={audioRef}
          src={AUDIO_SRC}
          preload="none"
          aria-hidden
          onTimeUpdate={(event) => setSeconds(event.currentTarget.currentTime)}
          onPlaying={() => setPlayState("playing")}
          onPause={() => setPlayState("idle")}
          onEnded={() => setSeconds(0)}
          onError={() => setPlayState("error")}
        />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   PlayPauseCta — premium play/pause button that visually matches the rest
   of the design system (gradient ring, border beam, sheen sweep, scaling,
   magnetic-friendly focus ring, and a premium shimmer while loading).
   --------------------------------------------------------------------- */

interface PlayPauseCtaProps {
  playState: PlayState;
  isLoading: boolean;
  isPlaying: boolean;
  onToggle: () => void;
  reduce: boolean;
}

function PlayPauseCta({
  playState,
  isLoading,
  isPlaying,
  onToggle,
  reduce,
}: PlayPauseCtaProps) {
  const label = isPlaying
    ? "Pause voice demo"
    : isLoading
      ? "Loading voice demo"
      : playState === "error"
        ? "Retry voice demo"
        : "Play voice demo";

  return (
    <m.button
      type="button"
      onClick={onToggle}
      disabled={isLoading}
      aria-busy={isLoading}
      aria-label={label}
      aria-pressed={isPlaying}
      data-cursor="hover"
      whileHover={reduce ? undefined : { scale: 1.04 }}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      transition={{ duration: 0.25, ease: EASE_VN }}
      className="vn-border-beam group/play relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[image:var(--vn-grad-brand)] px-6 py-3 text-[0.92rem] font-medium text-white shadow-[0_10px_30px_-12px_rgba(139,92,246,0.6)] transition-[box-shadow,filter] duration-[var(--vn-dur-std)] ease-vn hover:shadow-[0_20px_44px_-14px_rgba(139,92,246,0.85)] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-bright/70 disabled:cursor-wait"
    >
      {/* Sheen sweep on hover — mirrors the header CTA. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.35)_50%,transparent_75%)] transition-transform duration-700 ease-vn group-hover/play:translate-x-full"
      />

      {/* Loading shimmer — visible only while the MP3 is downloading /
         buffering. Sits behind the icon. */}
      {isLoading && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <m.span
            className="absolute inset-y-0 -left-1/2 w-1/2 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.45)_50%,transparent_75%)]"
            animate={{ x: ["0%", "300%"] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      )}

      {/* Icon — Play / Pause with a small crossfade. */}
      <span className="relative z-10 grid size-4 place-items-center">
        <m.span
          key={playState}
          initial={reduce ? false : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: EASE_VN }}
          className="grid place-items-center"
        >
          {playState === "error" ? (
            <VolumeX className="size-4" strokeWidth={2} />
          ) : isPlaying ? (
            <Pause className="size-4" fill="currentColor" strokeWidth={1.5} />
          ) : (
            <Play
              className="size-4 translate-x-[1px]"
              fill="currentColor"
              strokeWidth={1.5}
            />
          )}
        </m.span>
      </span>

      <span className="relative z-10">
        {isPlaying ? "Pause" : isLoading ? "Loading" : playState === "error" ? "Retry" : "Play"} demo
      </span>
    </m.button>
  );
}
