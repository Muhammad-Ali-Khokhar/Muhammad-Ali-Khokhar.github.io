"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  /** Internal page: the whole card is the link. */
  href?: string;
};

/** How far a card tilts towards the pointer, in degrees at its edges. */
const TILT = 5;

function follow(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return; // touch: no hover effects to follow
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
  el.style.setProperty("--rx", `${(0.5 - y) * TILT}deg`);
  el.style.setProperty("--ry", `${(x - 0.5) * TILT}deg`);
}

function reset(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}

/** Card tilt and glow on hover via CSS variables (no re-render). */
export function SpotlightCard({ children, className, href }: Props) {
  const classes = cn("card card-live group", className);
  if (href) {
    return (
      <Link href={href} className={classes} onPointerMove={follow} onPointerLeave={reset}>
        {children}
      </Link>
    );
  }
  return (
    <div className={classes} onPointerMove={follow} onPointerLeave={reset}>
      {children}
    </div>
  );
}
