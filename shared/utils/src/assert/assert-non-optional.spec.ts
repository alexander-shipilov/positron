import { describe, expect, it } from "@jest/globals";

import { testAssertLike } from "../__tests__/test-assert-like";

import {
  ASSERT_NON_OPTIONAL_MESSAGE,
  assertNonOptional,
} from "./assert-non-optional";

describe(`function ${assertNonOptional.name}(value, message?)`, () => {
  it("should return `value` if `value` is not equal to `undefined`", () => {
    expect(assertNonOptional(1)).toBe(1);
    expect(assertNonOptional(null)).toBe(null);
  });

  it("should throw if `value` is equal to `undefined`", () => {
    expect(() => assertNonOptional(undefined)).toThrow();
  });

  testAssertLike(assertNonOptional, ASSERT_NON_OPTIONAL_MESSAGE, undefined);
});
