/**
 * Real media assets, in one place.
 *
 * Only files that actually exist in `public/` are listed here — the brief
 * forbids implying work Veniaro has not produced, so there are no placeholder
 * entries. The video filenames contain spaces (they predate this rebuild), so
 * the `src` values are pre-encoded; do not "tidy" them into unencoded paths.
 *
 * Every video has a generated poster frame, so a page can render the media
 * without downloading a megabyte of MP4 until the visitor asks for it.
 */

export interface VideoAsset {
  id: string;
  src: string;
  poster: string;
  /** Intrinsic size — set explicitly so the frame reserves space and CLS is 0. */
  width: number;
  height: number;
  /** Seconds. Shown as metadata, not a claim. */
  duration: number;
  label: string;
  /**
   * Path to a WebVTT caption file, e.g. `/Video/ugc-ad-1.en.vtt`.
   *
   * Optional only because the files do not exist yet. Prerecorded video with
   * audio needs captions to meet WCAG 2.2 Level A (1.2.2), so this is the
   * outstanding accessibility gap on these three assets — and it is a content
   * task, not a code one. Add the `.vtt` files to `public/Video/`, point these
   * fields at them, and `VideoFrame` renders the track with no other change.
   * Until then nothing is emitted, which is honest: a broken `<track>` src is
   * worse than an absent one.
   */
  captions?: string;
}

export const UGC_VIDEOS: readonly VideoAsset[] = [
  {
    id: "ugc-1",
    src: "/Video/UGC%20ad%201.mp4",
    poster: "/Video/ugc-ad-1-poster.webp",
    width: 480,
    height: 854,
    duration: 15,
    label: "Product demo — phone case",
  },
  {
    id: "ugc-2",
    src: "/Video/UGC%20ad%202.mp4",
    poster: "/Video/ugc-ad-2-poster.webp",
    width: 480,
    height: 854,
    duration: 15,
    label: "Product demo — handheld",
  },
  {
    id: "ugc-3",
    src: "/Video/UGC%20ad%203.mp4",
    poster: "/Video/ugc-ad-3-poster.webp",
    width: 480,
    height: 854,
    duration: 12,
    label: "Product demo — short cut",
  },
] as const;

/** Voice agent sample. Audio only — no autoplay anywhere. */
export const VOICE_DEMO = {
  src: "/audio/ai-voice-demo.mp3",
  label: "AI voice agent — sample call",
} as const;

/**
 * AI image-generation source material and result. These are the actual inputs
 * and output from one generation, which is why the composite is honest: three
 * references in, one image out.
 *
 * Intrinsic sizes are recorded here for the same reason as the videos above —
 * every frame reserves its space before the image decodes, so the section
 * contributes no layout shift.
 */
export interface ImageAsset {
  src: string;
  label: string;
  /**
   * Description of what is in the frame, for screen readers.
   *
   * Deliberately separate from `label`: the frame renders `label` as a visible
   * figcaption, so passing the same string as `alt` had every one of these
   * images announced twice, and the caption ("Reference — model") describes the
   * image's *role* in the section rather than its content. Required, so a new
   * entry cannot quietly fall back to the caption again.
   */
  alt: string;
  width: number;
  height: number;
}

export const IMAGE_GEN: {
  inputs: readonly ImageAsset[];
  output: ImageAsset;
} = {
  inputs: [
    {
      src: "/image/image 1(upper clothes).webp",
      label: "Reference — upper garment",
      alt: "Flat product shot of an oversized red T-shirt printed with a dark red anime figure and arched lettering across the chest.",
      width: 246,
      height: 249,
    },
    {
      src: "/image/image 2 (lower clothes).jpg",
      label: "Reference — lower garment",
      alt: "Flat product shot of light-blue wide-leg jeans, front facing, on a white background.",
      width: 600,
      height: 900,
    },
    {
      src: "/image/image 3(character).jpg",
      label: "Reference — model",
      alt: "A young man in a plain grey T-shirt and black trousers, leaning against a railing beside water at night.",
      width: 735,
      height: 976,
    },
  ],
  output: {
    src: "/image/final image 4.png",
    label: "Generated result",
    alt: "The same man standing outside a lit café at night, now wearing the red graphic T-shirt and light-blue wide-leg jeans from the reference images, with white trainers.",
    width: 1023,
    height: 1537,
  },
} as const;

