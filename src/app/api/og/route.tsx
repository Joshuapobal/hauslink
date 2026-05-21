import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1e2a4a 0%, #2d3f6b 100%)",
          padding: "60px",
        }}
      >
        {/* Logo + name row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "#22c55e",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
            }}
          >
            🏠
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span
              style={{
                fontSize: "52px",
                fontWeight: "800",
                color: "white",
                lineHeight: "1",
              }}
            >
              HausLink
            </span>
            <span
              style={{
                fontSize: "16px",
                color: "#94a3b8",
                letterSpacing: "3px",
                textTransform: "uppercase",
                marginTop: "8px",
              }}
            >
              CONNECT. RENT. MANAGE. ALL-IN-ONE.
            </span>
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: "36px",
            fontWeight: "700",
            color: "white",
            textAlign: "center",
            marginBottom: "20px",
            maxWidth: "800px",
            lineHeight: "1.3",
          }}
        >
          Smart Property Management
          <span style={{ color: "#22c55e" }}> Across East Africa</span>
        </div>

        {/* Subline */}
        <div
          style={{
            fontSize: "20px",
            color: "#94a3b8",
            textAlign: "center",
            maxWidth: "700px",
            marginBottom: "40px",
          }}
        >
          Find homes, manage properties and collect rent with Mobile Money — all
          in one platform
        </div>

        {/* Country flags */}
        <div
          style={{
            display: "flex",
            gap: "40px",
            color: "#22c55e",
            fontSize: "18px",
            fontWeight: "600",
          }}
        >
          <span>🇷🇼 Rwanda</span>
          <span>🇰🇪 Kenya</span>
          <span>🇺🇬 Uganda</span>
          <span>🇹🇿 Tanzania</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
