import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Convergence UI — Live Theme Editor for Next.js";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f140f 0%, #1a1f1a 100%)",
          fontFamily: '"Geist Sans", system-ui, sans-serif',
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: "72px",
              fontWeight: "900",
              color: "#ffffff",
              margin: "0",
              letterSpacing: "-2px",
              lineHeight: "1.2",
            }}
          >
            CONVERGENCE
          </h1>

          <p
            style={{
              fontSize: "28px",
              color: "#a1a8a1",
              margin: "0 0 20px 0",
              fontWeight: "500",
            }}
          >
            Live Theme Editor for Next.js
          </p>

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "20px",
            }}
          >
            <span
              style={{
                padding: "8px 16px",
                backgroundColor: "#4a9d6f",
                color: "#ffffff",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              Real-time Theming
            </span>
            <span
              style={{
                padding: "8px 16px",
                backgroundColor: "#2a3d2a",
                color: "#a1a8a1",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: "600",
                border: "1px solid #3a4d3a",
              }}
            >
              No Code Changes
            </span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "40px",
            right: "60px",
            fontSize: "14px",
            color: "#686f68",
          }}
        >
          convergence.suryansu.in
        </div>
      </div>
    ),
    { ...size },
  );
}
