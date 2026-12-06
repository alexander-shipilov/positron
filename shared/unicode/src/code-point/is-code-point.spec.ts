import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CodePoint } from "./code-point";
import { CODE_POINT_LIMIT } from "./code-point-limit";
import { isCodePoint } from "./is-code-point";

describe(`function ${isCodePoint.name}(maybeCodePoint)`, () => {
  it("should return `true` if `maybeCodePoint` is an integer \
      within `[0, 0x10FFFF]`", () => {
    expect(isCodePoint(0)).toBe(true);
    expect(isCodePoint(-0)).toBe(true);
    expect(isCodePoint(0x41)).toBe(true);
    expect(isCodePoint(0xffff)).toBe(true);
    expect(isCodePoint(0x10000)).toBe(true);
    expect(isCodePoint(CODE_POINT_LIMIT - 1)).toBe(true);
  });

  it("should return `false` if `maybeCodePoint` is out of valid Unicode \
      code point range", () => {
    expect(isCodePoint(-1)).toBe(false);
    expect(isCodePoint(CODE_POINT_LIMIT)).toBe(false);
    expect(isCodePoint(Number.MAX_SAFE_INTEGER)).toBe(false);
    expect(isCodePoint(Number.MIN_SAFE_INTEGER)).toBe(false);
  });

  it("should return `false` if `maybeCodePoint` is not a safe integer", () => {
    expect(isCodePoint(1.5)).toBe(false);
    expect(isCodePoint(Number.NaN)).toBe(false);
    expect(isCodePoint(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isCodePoint(Number.NEGATIVE_INFINITY)).toBe(false);
    expect(isCodePoint("65")).toBe(false);
    expect(isCodePoint(65n)).toBe(false);
    expect(isCodePoint(null)).toBe(false);
    expect(isCodePoint(undefined)).toBe(false);
  });

  it("should narrow type to `CodePoint`", () => {
    const value: unknown = 0x41;

    if (isCodePoint(value)) {
      expectTypeOf(value).toEqualTypeOf<CodePoint>();
    }
  });
});
