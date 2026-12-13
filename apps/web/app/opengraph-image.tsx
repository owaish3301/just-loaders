import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Just Loaders — 32 copy-paste React and SVG loading components with zero dependencies";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const SYNAPSE_NODES = [
  { x: 4.8, y: 12 },
  { x: 10.2, y: 6.2 },
  { x: 15.8, y: 9.1 },
  { x: 19.2, y: 14.9 },
  { x: 10.2, y: 17.8 },
];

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
          padding: "56px 68px",
          background: "#e4e3de",
          color: "#161616",
          fontFamily: "sans-serif",
          border: "10px solid #161616",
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
              fontSize: 19,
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
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 600,
                lineHeight: 1.06,
                letterSpacing: "-0.04em",
              }}
            >
              Copy-paste React loaders.
            </div>
            <div
              style={{
                fontSize: 56,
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
              flexDirection: "column",
              width: "332px",
              border: "2px solid rgba(22, 22, 22, 0.25)",
              background: "#e4e3de",
            }}
          >
            <div style={{ display: "flex", borderBottom: "2px solid rgba(22, 22, 22, 0.2)" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  width: "165px",
                  height: "145px",
                  borderRight: "2px solid rgba(22, 22, 22, 0.2)",
                }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="8"
                    fill="none"
                    stroke="#161616"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="18 48"
                  />
                </svg>
                <span style={{ fontSize: 15, color: "#3a3a3a", fontFamily: "monospace" }}>
                  spinner.tsx
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  width: "165px",
                  height: "145px",
                }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="7.8"
                    fill="none"
                    stroke="#161616"
                    strokeWidth="1.8"
                  />
                  <line
                    x1="12"
                    y1="5.8"
                    x2="12"
                    y2="17.4"
                    stroke="#161616"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14.5 9.1 C14.5 7.9 13.4 7.3 12 7.3 C10.4 7.3 9.3 8.2 9.3 9.5 C9.3 10.9 10.6 11.3 12 11.6 C13.4 11.9 14.7 12.3 14.7 13.7 C14.7 15 13.6 15.9 12 15.9 C10.6 15.9 9.5 15.3 9.5 14.1"
                    fill="none"
                    stroke="#161616"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <span style={{ fontSize: 15, color: "#3a3a3a", fontFamily: "monospace" }}>
                  dollar.tsx
                </span>
              </div>
            </div>

            <div style={{ display: "flex" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  width: "165px",
                  height: "145px",
                  borderRight: "2px solid rgba(22, 22, 22, 0.2)",
                }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24">
                  <circle cx="6.2" cy="7.5" r="0.8" fill="#161616" opacity="0.24" />
                  <circle cx="8.2" cy="5.8" r="1.1" fill="#161616" opacity="0.44" />
                  <circle cx="10.6" cy="4.7" r="1.4" fill="#161616" opacity="0.68" />
                  <circle cx="13.4" cy="4.5" r="1.75" fill="#161616" opacity="0.85" />
                  <circle cx="16.2" cy="5.4" r="2.1" fill="#161616" />
                </svg>
                <span style={{ fontSize: 15, color: "#3a3a3a", fontFamily: "monospace" }}>
                  comet.tsx
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  width: "165px",
                  height: "145px",
                }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24">
                  <path
                    d="M4.8 12 L10.2 6.2 L15.8 9.1 L19.2 14.9 L10.2 17.8 Z M10.2 6.2 L10.2 17.8 M15.8 9.1 L10.2 17.8 M4.8 12 L15.8 9.1"
                    fill="none"
                    stroke="#161616"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                  <path
                    d="M4.8 12 L10.2 6.2 L15.8 9.1"
                    fill="none"
                    stroke="#1d4ed8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {SYNAPSE_NODES.map((n, idx) => (
                    <circle
                      key={idx}
                      cx={n.x}
                      cy={n.y}
                      r={idx === 2 ? "2.1" : "1.6"}
                      fill={idx === 2 ? "#1d4ed8" : "#161616"}
                    />
                  ))}
                </svg>
                <span style={{ fontSize: 15, color: "#3a3a3a", fontFamily: "monospace" }}>
                  synapse.tsx
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(22, 22, 22, 0.22)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#3a3a3a",
            fontFamily: "monospace",
          }}
        >
          <span>Pick → Copy single .tsx file → Import &amp; ship</span>
          <span style={{ color: "#161616" }}>justloaders.owaish.codes</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
