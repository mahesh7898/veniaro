import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

export const runtime = "edge";
export const alt = "Veniaro — websites, applications and AI systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The social card, in the V2 "Paper & Press" system.
 *
 * Rebuilt from the pre-V2 version, which was a dark violet-gradient card
 * reading "Digital products, engineered like couture" — the wrong positioning
 * and the exact glossy-AI-startup look the design brief rules out. This is the
 * one Veniaro image most people see before they see the site, so it has to be
 * the same object as the site: warm paper, hard ink rules, one accent, zero
 * gradients.
 *
 * No webfont is fetched. `next/og` would need the Archivo binary at request
 * time, and a card that depends on a third-party font request is a card that
 * silently fails to render; weight here comes from scale and 8px ink rules
 * instead, which is how the system works on the page too.
 *
 * Deliberately not per-route: `buildMetadata` sets `openGraph.images`
 * explicitly, which takes precedence over Next's file convention, so adding
 * `opengraph-image.tsx` under a segment would have no effect until that route
 * also passes `ogImage`. One brand card, and the differentiation lives in the
 * per-route title and description that sit next to it in the preview.
 */
const PAPER = "#f5f3ee";
const INK = "#0b0b0c";
const ACCENT = "#3a2be8";
const MUTED = "#6a6a72";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          border: `10px solid ${INK}`,
        }}
      >
        {/* Masthead: mark, wordmark, and the three capabilities as a label. */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `8px solid ${INK}`,
            padding: "34px 56px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 26, height: 26, background: INK }} />
            <div
              style={{
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              Veniaro
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 21,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            Product studio
          </div>
        </div>

        {/* The positioning, stated once, at the size it deserves. */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "0 56px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              textTransform: "uppercase",
              maxWidth: 940,
            }}
          >
            We build websites, applications &amp; AI systems.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 27,
              lineHeight: 1.4,
              color: "#2c2c31",
              maxWidth: 820,
            }}
          >
            Strategy, design, engineering and automation — under one roof.
          </div>
        </div>

        {/* Ink footer band: the three capabilities, then the domain. */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: INK,
            color: PAPER,
            padding: "26px 56px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
            {["Websites", "Applications", "AI Automation"].map((item, i) => (
              <div
                key={item}
                style={{ display: "flex", alignItems: "center", gap: 12 }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    background: i === 0 ? ACCENT : PAPER,
                  }}
                />
                <div
                  style={{
                    fontSize: 22,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {item}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: "0.06em" }}>
            {SITE.url.replace("https://", "").replace(/\/$/, "")}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
