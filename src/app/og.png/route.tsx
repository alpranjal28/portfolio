import { ImageResponse } from "next/og";

// Link-preview image, rendered once at build time and exported as /og.png.
// A route handler (not the opengraph-image convention) so the exported file
// keeps its .png extension and static hosts serve it as image/png.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          gap: "40px",
          // DESIGN.md page background: from-blue-100 to-red-200
          background: "linear-gradient(to bottom, #dbeafe, #fecaca)",
          color: "#000",
        }}
      >
        {/* Logo, as in the navbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            alignSelf: "flex-start",
            background: "#000",
            borderRadius: 12,
            padding: 8,
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          <span style={{ color: "#fff", padding: "0 14px" }}>Pranjal</span>
          <span
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: "6px 14px",
            }}
          >
            Lakra
          </span>
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          Crafting Scalable Solutions, One Line of Code at a Time
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32 }}>
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: 999,
              background: "#f87171", // red-400 accent
            }}
          />
          Full-stack developer · TypeScript · Next.js · Node.js · AWS
        </div>
      </div>
    ),
    size
  );
}
