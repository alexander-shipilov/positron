import { describe, expect, it } from "@jest/globals";

import type { Nullish } from "@positron/types";

import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_NULL_MESSAGE, assertNull } from "./assert-null";

describe(`function ${assertNull.name}(value, message?)`, () => {
  it("should return `value` if `value` is equal to `null`", () => {
    expect(assertNull(null)).toBe(null);
  });

  it("should throw if `value` is not equal to `null`", () => {
    expect(() => assertNull(undefined)).toThrow();
  });

  testAssertLike(assertNull, ASSERT_NULL_MESSAGE, 1 as Nullish<number>);
});
