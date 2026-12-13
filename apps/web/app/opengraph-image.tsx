import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Just Loaders — 32 copy-paste React and SVG loading components with zero dependencies";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#e4e3de",
          color: "#161616",
          fontFamily: "sans-serif",
          border: "12px solid #161616",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            Just Loaders
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#1d4ed8",
              fontFamily: "monospace",
            }}
          >
            32 REACT + SVG LOADERS · 0 DEPS
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
            }}
          >
            Copy-paste React loaders.
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
              color: "#3a3a3a",
            }}
          >
            No npm install.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(22, 22, 22, 0.22)",
            paddingTop: "28px",
            fontSize: 22,
            color: "#3a3a3a",
            fontFamily: "monospace",
          }}
        >
          <span>spinner.tsx · synapse.tsx · terminal.tsx · comet.tsx</span>
          <span style={{ color: "#161616" }}>justloaders.owaish.codes</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
