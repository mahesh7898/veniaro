import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Framed still image with a mono caption strip.
 *
 * A server component — there is no interaction here, so it ships no JS. Sizing
 * is required rather than optional: every call site must state the intrinsic
 * dimensions so the frame reserves space before the image decodes.
 */
export function ImageFrame({
  src,
  alt,
  width,
  height,
  label,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
  className,
  ratio,
}: {
  src: string;
  /**
   * What is in the frame. Must describe the image, not repeat `label` — the
   * caption is rendered as visible text, so passing the same string means a
   * screen reader announces it twice.
   */
  alt: string;
  width: number;
  height: number;
  /** Mono caption. Omit for purely illustrative images. */
  label?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Override the displayed aspect ratio, e.g. "3 / 4" for a uniform grid. */
  ratio?: string;
}) {
  return (
    <figure className={cn("vb-frame-sm flex flex-col", className)}>
      <div className="relative bg-vb-paper-3" style={{ aspectRatio: ratio ?? `${width} / ${height}` }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
      {label ? (
        <figcaption className="vb-label border-t-2 border-vb-ink px-4 py-3 text-vb-ink">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}
