import { ImageResponse } from "next/og";

import { CASE_STUDIES, PROFILE, type CaseStudy } from "@/content/site";
import { findCaseStudy } from "@/lib/links";

export const dynamic = "force-static";
export const dynamicParams = false;
const size = { width: 1200, height: 630 };

const KIND: Record<CaseStudy["icon"], string> = {
  agents: "AI agents",
  chat: "RAG assistant",
  document: "Document AI",
  sourcely: "Document AI",
  vision: "Computer vision",
  medical: "Deep learning",
  sign: "Computer vision",
};

type Params = { params: Promise<{ file: string }> };

/** One share image per case study, built to out/og/<slug>.png. */
export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ file: `${study.slug}.png` }));
}

export async function GET(_request: Request, { params }: Params) {
  const slug = (await params).file.replace(/\.png$/, "");
  const study = findCaseStudy(slug);
  if (!study) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 80px",
        background: "linear-gradient(135deg, #fafaf9 0%, #fafaf9 55%, #ccfbf1 100%)",
        color: "#18181b",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            background: "#0f766e",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
          }}
        >
          {PROFILE.initials}
        </div>
        <div style={{ fontSize: 24, color: "#57534e" }}>{`Case study · ${study.status}`}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 60, letterSpacing: "-0.03em", lineHeight: 1.08, maxWidth: 1040 }}>
          {study.title}
        </div>
        <div style={{ fontSize: 34, color: "#0f766e", maxWidth: 1040, lineHeight: 1.25 }}>
          {study.outcome}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ display: "flex", gap: 12 }}>
          {[KIND[study.icon]].map((label) => (
            <div
              key={label}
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
              {label}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 24, color: "#57534e" }}>{PROFILE.name}</div>
      </div>
    </div>,
    size,
  );
}
