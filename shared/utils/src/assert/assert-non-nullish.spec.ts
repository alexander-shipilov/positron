import { describe, expect, it } from "@jest/globals";

import { testAssertLike } from "../__tests__/test-assert-like";

import {
  ASSERT_NON_NULLISH_MESSAGE,
  assertNonNullish,
} from "./assert-non-nullish";

describe(`function ${assertNonNullish.name}(value, message?)`, () => {
  it("should return `value` if `value` is not equal to `null`", () => {
    expect(assertNonNullish(1)).toBe(1);
    // eslint-disable-next-line @typescript-eslint/no-confusing-void-expression
    expect(assertNonNullish(undefined)).toBe(undefined);
  });

  it("should throw if `value` is equal to `null`", () => {
    expect(() => assertNonNullish(null)).toThrow();
  });

  testAssertLike(assertNonNullish, ASSERT_NON_NULLISH_MESSAGE, null);
});
