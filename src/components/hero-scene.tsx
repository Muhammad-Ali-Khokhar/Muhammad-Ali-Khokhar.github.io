// Hero console: Documents, RAG, Agents, Vision (4s each). CSS only (.cycle-* in globals.css);
// first panel stays under reduced motion.
import type { CSSProperties, ReactNode } from "react";

const PANEL_SECONDS = 4;
const TABS = ["Documents", "RAG", "Agents", "Vision"] as const;

/** Delay for the k-th item that appears inside panel `panel`. */
function pop(panel: number, k: number): CSSProperties {
  return { animationDelay: `${panel * PANEL_SECONDS + 0.5 + k * 0.45}s` };
}

function Panel({ index, caption, children }: { index: number; caption: string; children: ReactNode }) {
  return (
    <div className="cycle-panel" style={{ animationDelay: `${index * PANEL_SECONDS}s` }}>
      <div className="h-[232px] sm:h-[218px]">{children}</div>
      <p className="mt-3 flex items-center gap-2 text-[13px] text-muted">
        <span className="size-1.5 rounded-full bg-accent-bright" />
        {caption}
      </p>
    </div>
  );
}

const DOC_LINES = [70, 92, 55, 84, 64, 78, 50];
const DOC_MARKS = [
  { line: 1, field: "Borrower", value: "J. Martin" },
  { line: 3, field: "Loan amount", value: "$412,000" },
  { line: 5, field: "Closing date", value: "2026-03-14" },
];

function DocumentsPanel() {
  return (
    <Panel index={0} caption="Document AI · every value linked to its source">
      <div className="grid h-full grid-cols-[1fr_1.1fr] gap-4">
        <div className="relative overflow-hidden rounded-xl border border-border bg-bg p-3">
          <div className="mb-2.5 font-mono text-[10px] text-muted">mortgage.pdf · p.3</div>
          <div className="relative flex flex-col gap-2.5">
            {DOC_LINES.map((width, i) => (
              <div key={i} className="doc-line" style={{ width: `${width}%` }} />
            ))}
            {DOC_MARKS.map((mark, k) => (
              <div
                key={mark.line}
                className="cycle-pop absolute -left-1 h-4 rounded-md border-[1.5px] border-accent-bright bg-accent-soft"
                style={{
                  top: mark.line * 18 - 4,
                  width: `calc(${DOC_LINES[mark.line]}% + 8px)`,
                  ...pop(0, k),
                }}
              />
            ))}
          </div>
          <div className="scan" />
        </div>
        <div className="flex flex-col justify-center gap-2">
          {DOC_MARKS.map((mark, k) => (
            <div
              key={mark.field}
              className="cycle-pop rounded-xl border border-border bg-bg px-3 py-2"
              style={pop(0, k + 0.5)}
            >
              <div className="text-[11px] text-muted">{mark.field}</div>
              <div className="flex items-center justify-between font-mono text-[13px] font-semibold">
                {mark.value}
                <span className="text-[10px] font-normal text-accent">p.3 ↗</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

const SOURCES = [
  { name: "policy.pdf · §4", hit: true },
  { name: "handbook-ar.pdf · p.12", hit: true },
  { name: "faq.docx · Q7", hit: false },
];

function RagPanel() {
  return (
    <Panel index={1} caption="RAG · cited answers, only from what you may see">
      <div className="flex h-full flex-col gap-2.5">
        <div className="self-end rounded-2xl rounded-br-md bg-btn px-3.5 py-2 text-[13px] text-btn-text">
          How much notice does a tenant need?
        </div>
        <div className="grid grid-cols-3 gap-2">
          {SOURCES.map((source, k) => (
            <div
              key={source.name}
              className="relative overflow-hidden rounded-lg border border-border bg-bg p-2"
            >
              <div className="mb-1.5 truncate font-mono text-[9.5px] text-muted">{source.name}</div>
              <div className="doc-line mb-1 w-[90%]" />
              <div className="doc-line w-[65%]" />
              {source.hit ? (
                <div
                  className="cycle-pop absolute inset-0 rounded-lg border-[1.5px] border-accent-bright bg-accent-soft/60"
                  style={pop(1, k)}
                />
              ) : null}
            </div>
          ))}
        </div>
        <div
          className="cycle-pop rounded-2xl rounded-bl-md border border-border bg-bg px-3.5 py-2.5 text-[13px] leading-relaxed"
          style={pop(1, 2)}
        >
          60 days&apos; written notice, given before the rent date.{" "}
          <span className="rounded bg-accent-soft px-1 font-mono text-[11px] text-accent">[1]</span>{" "}
          <span className="rounded bg-accent-soft px-1 font-mono text-[11px] text-accent">[2]</span>
        </div>
        <div className="cycle-pop flex flex-wrap gap-1.5 max-sm:hidden" style={pop(1, 3)}>
          {["2 of 3 sources used", "Arabic + English", "Your access level"].map((chip) => (
            <span key={chip} className="tag">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

const AGENT_STEPS = ["Read the deal file", "Check 14 closing rules", "Draft the client email"];

function AgentsPanel() {
  return (
    <Panel index={2} caption="Agents · plan, check, then ask before acting">
      <div className="flex h-full flex-col gap-2">
        {AGENT_STEPS.map((step, k) => (
          <div
            key={step}
            className="cycle-pop flex items-center gap-2.5 rounded-xl border border-border bg-bg px-3 py-2 text-[13px]"
            style={pop(2, k)}
          >
            <span className="flex size-5 flex-none items-center justify-center rounded-full bg-accent-soft font-mono text-[11px] text-accent">
              ✓
            </span>
            {step}
          </div>
        ))}
        <div
          className="cycle-pop mt-auto flex items-center justify-between gap-3 rounded-xl border-[1.5px] border-accent-bright bg-accent-soft/50 px-3 py-2.5"
          style={pop(2, 3)}
        >
          <span className="text-[13px] font-medium">Send the email to the client?</span>
          <span className="flex gap-1.5">
            <span className="rounded-lg border border-border bg-bg px-2.5 py-1 text-xs">Edit</span>
            <span className="relative rounded-lg bg-btn px-2.5 py-1 text-xs text-btn-text">
              Approve
              <span className="live-dot absolute -top-1 -right-1 size-2" />
            </span>
          </span>
        </div>
      </div>
    </Panel>
  );
}

const BOXES = [
  { label: "vehicle 0.94", className: "left-[12%] top-[22%] w-[22%] h-[24%]" },
  { label: "person 0.91", className: "left-[48%] top-[50%] w-[11%] h-[26%]" },
  { label: "crop stress 0.88", className: "left-[66%] top-[12%] w-[26%] h-[30%]" },
];

function VisionPanel() {
  return (
    <Panel index={3} caption="Computer vision · detection and classification, in real time">
      <div className="relative h-full overflow-hidden rounded-xl border border-border bg-bg">
        {/* An aerial view drawn with plain shapes: fields, a road, a few trees. */}
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-1.5 p-1.5 opacity-80">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="rounded-md"
              style={{ background: i % 3 === 0 ? "var(--accent-soft)" : "var(--surface-2)" }}
            />
          ))}
        </div>
        <div className="absolute top-0 bottom-0 left-[40%] w-3 bg-border/80" />
        <div className="scan" />
        {BOXES.map((box, k) => (
          <div
            key={box.label}
            className={`cycle-pop absolute rounded-sm border-2 border-accent-bright ${box.className}`}
            style={pop(3, k)}
          >
            <span className="absolute -top-[18px] left-[-2px] rounded-t-sm bg-accent-bright px-1 font-mono text-[9.5px] whitespace-nowrap text-white">
              {box.label}
            </span>
          </div>
        ))}
        <span className="absolute right-2 bottom-2 rounded-md bg-bg/90 px-2 py-0.5 font-mono text-[10px] text-muted">
          YOLOv11 · live
        </span>
      </div>
    </Panel>
  );
}

export function HeroScene() {
  return (
    <div className="relative lg:h-[440px]" aria-hidden="true">
      <div className="orbit size-[400px] max-lg:hidden">
        <i className="top-[calc(50%-5px)] -right-[5px] size-2.5" />
        <i className="top-[calc(50%-3.5px)] -left-[3.5px] size-[7px] opacity-60" />
      </div>
      <div className="orbit orbit-slow size-[300px] max-lg:hidden">
        <i className="-top-1 left-[calc(50%-4px)] size-2 opacity-80" />
      </div>

      <div className="card relative p-3 sm:p-4 lg:absolute lg:inset-x-[3%] lg:top-4">
        <div className="relative mb-4 grid grid-cols-4 rounded-xl bg-surface-2 p-1 text-center text-[12.5px] font-medium">
          <span className="cycle-tab" />
          {TABS.map((tab) => (
            <span key={tab} className="relative py-1.5">
              {tab}
            </span>
          ))}
        </div>
        <div className="relative h-[300px] sm:h-[250px]">
          <DocumentsPanel />
          <RagPanel />
          <AgentsPanel />
          <VisionPanel />
        </div>
      </div>

      <div className="card float absolute bottom-2 -left-2 z-10 flex items-center gap-2 px-3 py-2 text-[13px] [animation-delay:1s] max-lg:hidden">
        <span className="live-dot size-2" />
        Self-hosted LLMs, live
      </div>
      <div className="card float absolute -right-2 bottom-6 z-10 px-3 py-2 text-[13px] [animation-delay:2.5s] max-lg:hidden">
        PyTorch · LangGraph · vLLM
      </div>
    </div>
  );
}
