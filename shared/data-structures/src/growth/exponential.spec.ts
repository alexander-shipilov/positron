import { describe, expect, it } from "@jest/globals";

import { exponential } from "./exponential";

describe(`function ${exponential.name}(factor)`, () => {
  it("should multiply `current` by `factor` when `factor >= 1`", () => {
    const identity = exponential(1);
    const scale = exponential(1.5);

    expect(identity(16)).toBe(16);
    expect(scale(16)).toBe(24);
    expect(scale(24)).toBe(36);
  });

  it("should throw a `RangeError` if `factor` is less than `1` or not \
      finite", () => {
    const invalid = [
      0,
      -1,
      0.99,
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
    ];

    invalid.forEach((factor) => {
      expect(() => exponential(factor)).toThrow(RangeError);
    });
  });
});
