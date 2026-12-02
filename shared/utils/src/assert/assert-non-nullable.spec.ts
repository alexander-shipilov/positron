import { describe, expect, it } from "@jest/globals";

import { testAssertLike } from "../__tests__/test-assert-like";

import {
  ASSERT_NON_NULLABLE_MESSAGE,
  assertNonNullable,
} from "./assert-non-nullable";

describe(`function ${assertNonNullable.name}(value, message?)`, () => {
  it("should return `value` if `value` is not equal to `null` or `undefined`", () => {
    expect(assertNonNullable(1)).toBe(1);
    expect(assertNonNullable("")).toBe("");
  });

  it("should throw if `value` is equal to `null` or `undefined`", () => {
    expect(() => assertNonNullable(null)).toThrow();
    expect(() => assertNonNullable(undefined)).toThrow();
  });

  testAssertLike(assertNonNullable, ASSERT_NON_NULLABLE_MESSAGE, null);
});
