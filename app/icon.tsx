import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/**
 * Browser favicon — the official Veniaro "V" wordmark glyph (blue→purple
 * gradient with pixelated decay on the upper right) on the brand surface.
 * Mirrors /public/logo/veniaro-logo.png at favicon scale.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0b0f",
          borderRadius: 6,
          position: "relative",
        }}
      >
        {/* V glyph */}
        <svg
          viewBox="0 0 64 64"
          width="28"
          height="28"
          style={{ display: "block" }}
        >
          <defs>
            <linearGradient id="vGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="55%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <path
            d="M 16 16 L 26 16 L 32 36 L 38 16 L 48 16 L 36 48 L 28 48 Z"
            fill="url(#vGrad)"
          />
          {/* Pixel-decay squares */}
          <rect x="50" y="12" width="3" height="3" fill="#a855f7" />
          <rect x="46" y="20" width="3" height="3" fill="#7c3aed" />
          <rect x="42" y="14" width="2.5" height="2.5" fill="#60a5fa" />
          <rect x="48" y="26" width="2.5" height="2.5" fill="#60a5fa" />
          <rect x="44" y="30" width="2" height="2" fill="#a855f7" />
          <rect x="50" y="34" width="2" height="2" fill="#a78bfa" />
          <rect x="46" y="38" width="1.5" height="1.5" fill="#c4b5fd" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
