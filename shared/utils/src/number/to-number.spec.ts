import { describe, expect, it } from "@jest/globals";

import { toNumber } from "./to-number";

describe(`function ${toNumber.name}(value)`, () => {
  it("should return `value` if `value` is already a `number`", () => {
    expect(toNumber(0)).toBe(0);
    expect(toNumber(-0)).toBe(-0);
    expect(toNumber(1.5)).toBe(1.5);
    expect(toNumber(Number.NaN)).toBeNaN();
    expect(toNumber(Number.POSITIVE_INFINITY)).toBe(Number.POSITIVE_INFINITY);
  });

  it("should convert `NumericLike` values to `number`", () => {
    expect(toNumber(false)).toBe(0);
    expect(toNumber(true)).toBe(1);
    expect(toNumber(42n)).toBe(42);
    expect(toNumber("")).toBe(0);
    expect(toNumber("3.14")).toBe(3.14);
    expect(toNumber("abc")).toBeNaN();
  });
});
