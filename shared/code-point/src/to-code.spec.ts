import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Code } from "./code";
import { CODE_POINT_LIMIT } from "./code-point-limit";
import { toCode } from "./to-code";

describe(`function ${toCode.name}(value)`, () => {
  it("should return `value` narrowed to `Code` if `value` is a valid code \
      point", () => {
    expect(toCode(0)).toBe(0);
    expect(toCode(0x41)).toBe(0x41);
    expect(toCode(CODE_POINT_LIMIT - 1)).toBe(CODE_POINT_LIMIT - 1);
    expectTypeOf(toCode(0x41)).toEqualTypeOf<Code>();
  });

  it("should throw `RangeError` if `value` is not a valid code point", () => {
    expect(() => toCode(-1)).toThrow(RangeError);
    expect(() => toCode(CODE_POINT_LIMIT)).toThrow(RangeError);
    expect(() => toCode(1.1)).toThrow(RangeError);
    expect(() => toCode(Number.NaN)).toThrow(RangeError);
    expect(() => toCode(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});
