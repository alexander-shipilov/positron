import { describe, expect, it } from "@jest/globals";

import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_UNDEFINED_MESSAGE, assertUndefined } from "./assert-undefined";

describe(`function ${assertUndefined.name}(value, message?)`, () => {
  it("should return `value` if `value` is equal to `undefined`", () => {
    // eslint-disable-next-line @typescript-eslint/no-confusing-void-expression
    expect(assertUndefined(undefined)).toBe(undefined);
  });

  it("should throw if `value` is not equal to `undefined`", () => {
    expect(() => {
      assertUndefined(null);
    }).toThrow();
  });

  testAssertLike(assertUndefined, ASSERT_UNDEFINED_MESSAGE, null);
});
