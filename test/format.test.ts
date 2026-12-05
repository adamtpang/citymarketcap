import { describe, expect, test } from "vitest";
import { compact, formatFull, formatPercent, formatUsd, roundSig } from "@/lib/format";

describe("roundSig", () => {
  test("keeps three significant digits", () => {
    expect(roundSig(14_946_123_456_789)).toBe(14_900_000_000_000);
    expect(roundSig(0.012345)).toBe(0.0123);
    expect(roundSig(0)).toBe(0);
  });
});

describe("compact", () => {
  test("uses T, B, M and K suffixes", () => {
    expect(compact(14_946_123_456_789)).toBe("14.9T");
    expect(compact(681_234_000_000)).toBe("681B");
    expect(compact(20_465_631)).toBe("20.5M");
    expect(compact(4_200)).toBe("4.2K");
    expect(compact(950)).toBe("950");
  });

  test("never shows false precision", () => {
    expect(compact(3_847_222_019_441)).toBe("3.85T");
  });

  test("carries over to the next unit when rounding reaches 1000", () => {
    expect(compact(999_600_000_000)).toBe("1T");
    expect(compact(999_700_000)).toBe("1B");
  });

  test("drops trailing zeros", () => {
    expect(compact(1_200_000_000_000)).toBe("1.2T");
  });
});

describe("currency and percent", () => {
  test("formatUsd adds a dollar sign", () => {
    expect(formatUsd(2_572_000_000_000)).toBe("$2.57T");
  });

  test("formatPercent", () => {
    expect(formatPercent(8.1)).toBe("8.1%");
    expect(formatPercent(100)).toBe("100%");
  });

  test("formatFull shows whole numbers with separators", () => {
    expect(formatFull(696277, "USD")).toBe("$696,277");
    expect(formatFull(265065975, "persons")).toBe("265,065,975");
    expect(formatFull(54.5, "percent")).toBe("54.5%");
  });
});
