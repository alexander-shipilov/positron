import { describe, expect, it } from "@jest/globals";

import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_FINITE_MESSAGE, assertFinite } from "./assert-finite";

describe(`function ${assertFinite.name}(value, message?)`, () => {
  it("should return `value` if `value` is a finite number", () => {
    expect(assertFinite(0)).toBe(0);
    expect(assertFinite(Number.MAX_VALUE)).toBe(Number.MAX_VALUE);
    expect(assertFinite(Number.MIN_VALUE)).toBe(Number.MIN_VALUE);
  });

  it("should throw if `value` is not a finite number", () => {
    expect(() => assertFinite(NaN)).toThrow();
    expect(() => assertFinite(Infinity)).toThrow();
    expect(() => assertFinite(-Infinity)).toThrow();
  });

  testAssertLike(assertFinite, ASSERT_FINITE_MESSAGE, NaN);
});
