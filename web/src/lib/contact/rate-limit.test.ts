import { describe, expect, it } from "vitest";
import { takeToken } from "./rate-limit";

const MINUTE = 60 * 1000;

describe("takeToken", () => {
  it("allows 3 attempts per 10 minutes, per key", () => {
    const t0 = 1_000_000;
    expect([0, 1, 2, 3].map((i) => takeToken("ip-a", t0 + i * MINUTE))).toEqual([
      true,
      true,
      true,
      false,
    ]);
    // Another visitor is not affected.
    expect(takeToken("ip-b", t0 + 3 * MINUTE)).toBe(true);
  });

  it("frees a slot once the oldest attempt leaves the window", () => {
    const t0 = 5_000_000;
    takeToken("ip-c", t0);
    takeToken("ip-c", t0 + MINUTE);
    takeToken("ip-c", t0 + 2 * MINUTE);
    expect(takeToken("ip-c", t0 + 10 * MINUTE - 1)).toBe(false);
    expect(takeToken("ip-c", t0 + 10 * MINUTE)).toBe(true);
    expect(takeToken("ip-c", t0 + 10 * MINUTE + 1)).toBe(false);
  });
});
