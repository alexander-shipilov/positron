import { describe, expect, it } from "@jest/globals";

import { linear } from "./linear";

describe(`function ${linear.name}(step)`, () => {
  it("should add `step` to `current` when `step >= 0`", () => {
    const identity = linear(0);
    const add = linear(1024);

    expect(identity(16)).toBe(16);
    expect(add(16)).toBe(1040);
    expect(add(1040)).toBe(2064);
  });

  it("should throw a `RangeError` if `step` is negative or not \
      finite", () => {
    const invalid = [
      -1,
      -0.01,
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
    ];

    invalid.forEach((step) => {
      expect(() => linear(step)).toThrow(RangeError);
    });
  });
});
