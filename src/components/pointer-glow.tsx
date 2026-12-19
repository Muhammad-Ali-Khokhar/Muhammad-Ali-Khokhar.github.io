"use client";

import type { PointerEvent, ReactNode } from "react";

import { cn } from "@/lib/cn";

/** A section whose background glow follows the mouse (sets --mx/--my; see .pointer-glow). */
export function PointerGlow({ children, className }: { children: ReactNode; className?: string }) {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  }
  return (
    <div className={cn("relative overflow-hidden", className)} onPointerMove={move}>
      {children}
    </div>
  );
}
