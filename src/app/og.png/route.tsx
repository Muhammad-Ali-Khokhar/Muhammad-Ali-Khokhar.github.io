import { ImageResponse } from "next/og";

import { PROFILE } from "@/content/site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

const TAGS = ["Document AI", "RAG assistants", "AI agents", "Computer vision"];

/** Share image for link previews (LinkedIn, WhatsApp), built to out/og.png. */
export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "linear-gradient(135deg, #fafaf9 0%, #fafaf9 55%, #ccfbf1 100%)",
        color: "#18181b",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            background: "#0f766e",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
          }}
        >
          {PROFILE.initials}
        </div>
        <div style={{ fontSize: 26, color: "#57534e" }}>Lahore · open to remote work</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 76, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{PROFILE.name}</div>
        <div style={{ fontSize: 40, color: "#0f766e" }}>{PROFILE.role}</div>
        <div style={{ fontSize: 28, color: "#57534e", maxWidth: 900, lineHeight: 1.35 }}>
          {PROFILE.headline}
        </div>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        {TAGS.map((tag) => (
          <div
            key={tag}
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: 999,
              border: "2px solid #99f6e4",
              background: "#ffffff",
              fontSize: 24,
              color: "#0f766e",
            }}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
