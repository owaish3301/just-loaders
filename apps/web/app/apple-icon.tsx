import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#e4e3de",
          border: "10px solid #161616",
        }}
      >
        <svg width="118" height="118" viewBox="0 0 32 32">
          <circle
            cx="16"
            cy="16"
            r="9.5"
            fill="none"
            stroke="#161616"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="40 24"
            transform="rotate(-90 16 16)"
          />
          <circle cx="16" cy="6.5" r="2.6" fill="#1d4ed8" />
        </svg>
      </div>
    ),
    {
      ...size,
    },
  );
}
