import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Code } from "./code";
import { CODE_POINT_LIMIT } from "./code-point-limit";
import { toCodeRange } from "./to-code-range";

describe(`function ${toCodeRange.name}(value)`, () => {
  it("should normalize a single code point into a `[code, code]` tuple", () => {
    expect(toCodeRange(0x41)).toEqual([0x41, 0x41]);
    expect(toCodeRange(0)).toEqual([0, 0]);
    expectTypeOf(toCodeRange(0x41)).toEqualTypeOf<[Code, Code]>();
  });

  it("should return `[start, end]` if `start <= end`", () => {
    expect(toCodeRange([0x30, 0x39])).toEqual([0x30, 0x39]);
    expect(toCodeRange([0x41, 0x41])).toEqual([0x41, 0x41]);
    expect(toCodeRange([0, CODE_POINT_LIMIT - 1])).toEqual([
      0,
      CODE_POINT_LIMIT - 1,
    ]);
  });

  it("should throw `RangeError` if `start` is greater than `end`", () => {
    expect(() => toCodeRange([0x39, 0x30])).toThrow(RangeError);
  });

  it("should throw `RangeError` if either bound is out of valid range", () => {
    expect(() => toCodeRange(-1)).toThrow(RangeError);
    expect(() => toCodeRange(CODE_POINT_LIMIT)).toThrow(RangeError);
    expect(() => toCodeRange([-1, 0x10])).toThrow(RangeError);
    expect(() => toCodeRange([0x10, CODE_POINT_LIMIT])).toThrow(RangeError);
  });
});
