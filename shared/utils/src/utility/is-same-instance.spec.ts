import { describe, expect, it } from "@jest/globals";

import { isSameInstance } from "./is-same-instance";

describe(`function ${isSameInstance.name}(value, expected, Expected)`, () => {
  it("should return `true` if `expected === value`", () => {
    const value: unknown[] = [];

    expect(isSameInstance(value, value, Array)).toBe(true);
  });

  it("should return `true` if `expected` is instance of `Expected`", () => {
    const value: unknown[] = [];
    const expected: string[] = [];

    expect(isSameInstance(value, expected, Array)).toBe(true);
  });

  it("should return `false` if `value` is neither `expected` nor an instance of `Expected`", () => {
    const value: object = {};
    const expected: unknown[] = [];

    expect(isSameInstance(value, expected, Array)).toBe(false);
  });
});
