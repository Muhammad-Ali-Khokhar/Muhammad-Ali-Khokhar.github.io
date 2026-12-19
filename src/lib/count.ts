/** Ease-out cubic: fast at first, settling gently on the final value. */
export function easeOut(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - (1 - clamped) ** 3;
}

/** The number shown at `progress` (0–1) of a count-up to `value`, with fixed decimals. */
export function countValue(value: number, progress: number, decimals = 0): string {
  const current = value * Math.min(1, Math.max(0, progress));
  return current.toFixed(decimals);
}
