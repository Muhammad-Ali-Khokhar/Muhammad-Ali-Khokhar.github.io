import { describe, expect, it } from "vitest";

import { countValue, easeOut } from "@/lib/count";

describe("count-up", () => {
  it("eases from 0 to 1 and clamps outside that range", () => {
    expect(easeOut(0)).toBe(0);
    expect(easeOut(1)).toBe(1);
    expect(easeOut(0.5)).toBeGreaterThan(0.5);
    expect(easeOut(-1)).toBe(0);
    expect(easeOut(2)).toBe(1);
  });

  it("shows the value at a given progress with fixed decimals", () => {
    expect(countValue(2.5, 0, 1)).toBe("0.0");
    expect(countValue(2.5, 1, 1)).toBe("2.5");
    expect(countValue(3, 0.5)).toBe("2");
    expect(countValue(3, 7)).toBe("3");
  });
});
