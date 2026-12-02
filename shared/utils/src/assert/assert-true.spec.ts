import { describe, expect, it } from "@jest/globals";

import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_TRUE_MESSAGE, assertTrue } from "./assert-true";

describe(`function ${assertTrue.name}(value, message?)`, () => {
  it("should return `value` if `value` is equal to `true`", () => {
    expect(assertTrue(true)).toBe(true);
  });

  it("should throw if `value` is not equal to `true`", () => {
    expect(() => assertTrue(false)).toThrow();
  });

  testAssertLike(assertTrue, ASSERT_TRUE_MESSAGE, false);
});
