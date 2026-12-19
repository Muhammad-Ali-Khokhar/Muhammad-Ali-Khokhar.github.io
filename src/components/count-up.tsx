"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { countValue, easeOut } from "@/lib/count";

type Props = { value: number; decimals?: number; suffix?: string; duration?: number };

/** Counts up once in view. Server renders the final value; static under reduced motion. */
export function CountUp({ value, decimals = 0, suffix = "", duration = 1400 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const still = useReducedMotion();
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!inView || still) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setProgress(easeOut(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, still, duration]);

  const final = `${countValue(value, 1, decimals)}${suffix}`;
  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {countValue(value, progress, decimals)}
        {suffix}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
