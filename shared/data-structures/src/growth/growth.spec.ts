import { describe, expect, it } from "@jest/globals";

import { exponential } from "./exponential";
import { growth } from "./growth";
import { linear } from "./linear";

describe(`function ${growth.name}(strategy)`, () => {
  it("should allow non-decreasing finite steps (`next >= current`)", () => {
    const multiply = growth(exponential(2));
    const add = growth(linear(8));
    const constant = growth((current) => current);

    expect(multiply(10)).toBe(20);
    expect(add(10)).toBe(18);
    expect(constant(10)).toBe(10);
  });

  it("should throw a `RangeError` if `strategy` produces a value less than \
      `current` or not finite", () => {
    const decreasing = growth(() => 0);
    const nanStep = growth(() => Number.NaN);
    const infStep = growth(() => Number.POSITIVE_INFINITY);

    expect(() => decreasing(10)).toThrow(RangeError);
    expect(() => nanStep(10)).toThrow(RangeError);
    expect(() => infStep(10)).toThrow(RangeError);
  });
});
