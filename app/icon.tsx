import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Browser favicon — gradient square with the V wordmark glyph. */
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
          background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #2563eb 100%)",
          borderRadius: 6,
          color: "white",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        V
      </div>
    ),
    { ...size },
  );
}
