import { cn } from "@/lib/utils";

/**
 * Framed audio player.
 *
 * A server component: the native `<audio controls>` element already gives
 * keyboard support, a scrubber and screen-reader labelling, so wrapping it in a
 * custom control bar would ship JavaScript to make the experience worse.
 *
 * `preload="none"` matters here — the brief forbids media autoloading on page
 * view, so nothing is fetched until the visitor presses play.
 */
export function AudioFrame({
  src,
  label,
  meta,
  className,
}: {
  src: string;
  /** Mono caption above the control strip. Describes what is being played. */
  label: string;
  /** Optional right-aligned note, e.g. a duration or a source. */
  meta?: string;
  className?: string;
}) {
  return (
    <figure className={cn("vb-frame-sm flex flex-col", className)}>
      <figcaption className="flex items-center justify-between gap-4 border-b-2 border-vb-ink px-4 py-3">
        <span className="vb-label text-vb-ink">{label}</span>
        {meta ? <span className="vb-label">{meta}</span> : null}
      </figcaption>
      <div className="bg-vb-paper-3 p-4">
        <audio
          src={src}
          controls
          preload="none"
          className="block w-full"
          aria-label={label}
        />
      </div>
    </figure>
  );
}
