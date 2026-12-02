import { describe, expect, it } from "@jest/globals";

import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_FALSE_MESSAGE, assertFalse } from "./assert-false";

describe(`function ${assertFalse.name}(value, message?)`, () => {
  it("should return `value` if `value` is equal to `false`", () => {
    expect(assertFalse(false)).toBe(false);
  });

  it("should throw if `value` is not equal to `false`", () => {
    expect(() => assertFalse(true)).toThrow();
  });

  testAssertLike(assertFalse, ASSERT_FALSE_MESSAGE, true);
});
