import { describe, expect, it } from "@jest/globals";

import { toBigint } from "./to-bigint";

describe(`function ${toBigint.name}(value)`, () => {
  it("should return `value` if `value` is already a `bigint`", () => {
    expect(toBigint(0n)).toBe(0n);
    expect(toBigint(-42n)).toBe(-42n);
  });

  it("should convert booleans, integer numbers, and numeric strings to `bigint`", () => {
    expect(toBigint(false)).toBe(0n);
    expect(toBigint(true)).toBe(1n);
    expect(toBigint(0)).toBe(0n);
    expect(toBigint(-0)).toBe(0n);
    expect(toBigint(42)).toBe(42n);
    expect(toBigint("")).toBe(0n);
    expect(toBigint("42")).toBe(42n);
  });

  it("should throw `RangeError` for non-integer or non-finite numbers", () => {
    expect(() => toBigint(1.1)).toThrow(RangeError);
    expect(() => toBigint(Number.NaN)).toThrow(RangeError);
    expect(() => toBigint(Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => toBigint(Number.NEGATIVE_INFINITY)).toThrow(RangeError);
  });

  it("should throw `SyntaxError` for non-convertible strings", () => {
    expect(() => toBigint("abc")).toThrow(SyntaxError);
    expect(() => toBigint("1.1")).toThrow(SyntaxError);
  });
});
