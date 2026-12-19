import {
  Bot,
  Brain,
  Eye,
  FileScan,
  FileText,
  Hand,
  MessagesSquare,
  ScanEye,
  Search,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import type { CaseStudy } from "@/content/site";
import { cn } from "@/lib/cn";

const ICONS: Record<CaseStudy["icon"] | "extract" | "search" | "bot" | "eye", LucideIcon> = {
  document: FileText,
  chat: MessagesSquare,
  agents: Workflow,
  sourcely: FileScan,
  vision: ScanEye,
  medical: Brain,
  sign: Hand,
  extract: FileScan,
  search: Search,
  bot: Bot,
  eye: Eye,
};

/** A line icon in a soft teal tile; its strokes redraw when the card is hovered. */
export function IconTile({ name, className }: { name: keyof typeof ICONS; className?: string }) {
  const Icon = ICONS[name];
  return (
    <span
      className={cn(
        "flex size-11 flex-none items-center justify-center rounded-xl bg-accent-soft text-accent",
        className,
      )}
    >
      <Icon className="draw size-[22px]" strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}
