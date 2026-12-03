import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { CodePoint } from "./code-point";
import { CODE_POINT_LIMIT } from "./code-point-limit";
import { toCodePoint } from "./to-code-point";

describe(`function ${toCodePoint.name}(value)`, () => {
  it("should return `value` narrowed to `CodePoint` if `value` is a valid \
      code point", () => {
    expect(toCodePoint(0)).toBe(0);
    expect(toCodePoint(0x41)).toBe(0x41);
    expect(toCodePoint(CODE_POINT_LIMIT - 1)).toBe(CODE_POINT_LIMIT - 1);
    expectTypeOf(toCodePoint(0x41)).toEqualTypeOf<CodePoint>();
  });

  it("should throw `RangeError` if `value` is not a valid code point", () => {
    expect(() => toCodePoint(-1)).toThrow(RangeError);
    expect(() => toCodePoint(CODE_POINT_LIMIT)).toThrow(RangeError);
    expect(() => toCodePoint(1.1)).toThrow(RangeError);
    expect(() => toCodePoint(Number.NaN)).toThrow(RangeError);
    expect(() => toCodePoint(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});
