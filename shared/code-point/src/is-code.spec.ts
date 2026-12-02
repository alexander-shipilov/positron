import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Code } from "./code";
import { CODE_POINT_LIMIT } from "./code-point-limit";
import { isCode } from "./is-code";

describe(`function ${isCode.name}(maybeCode)`, () => {
  it("should return `true` if `maybeCode` is an integer within \
      `[0, 0x10FFFF]`", () => {
    expect(isCode(0)).toBe(true);
    expect(isCode(-0)).toBe(true);
    expect(isCode(0x41)).toBe(true);
    expect(isCode(0xffff)).toBe(true);
    expect(isCode(0x10000)).toBe(true);
    expect(isCode(CODE_POINT_LIMIT - 1)).toBe(true);
  });

  it("should return `false` if `maybeCode` is out of valid Unicode code \
      point range", () => {
    expect(isCode(-1)).toBe(false);
    expect(isCode(CODE_POINT_LIMIT)).toBe(false);
    expect(isCode(Number.MAX_SAFE_INTEGER)).toBe(false);
    expect(isCode(Number.MIN_SAFE_INTEGER)).toBe(false);
  });

  it("should return `false` if `maybeCode` is not a safe integer", () => {
    expect(isCode(1.5)).toBe(false);
    expect(isCode(Number.NaN)).toBe(false);
    expect(isCode(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isCode(Number.NEGATIVE_INFINITY)).toBe(false);
    expect(isCode("65")).toBe(false);
    expect(isCode(65n)).toBe(false);
    expect(isCode(null)).toBe(false);
    expect(isCode(undefined)).toBe(false);
  });

  it("should narrow type to `Code`", () => {
    const value: unknown = 0x41;

    if (isCode(value)) {
      expectTypeOf(value).toEqualTypeOf<Code>();
    }
  });
});
