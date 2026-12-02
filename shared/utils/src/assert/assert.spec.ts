import { describe, expect, it } from "@jest/globals";

import { testAssertLike } from "../__tests__/test-assert-like";

import { assert, ASSERT_MESSAGE } from "./assert";

describe(`function ${assert.name}(value, predicate, message?)`, () => {
  it("should return `value` if `value` satisfies `predicate`", () => {
    const value: readonly unknown[] = [];

    expect(assert(value, ({ length }) => length === 0)).toBe(value);
  });

  it("should throw if `value` does not satisfy `predicate`", () => {
    expect(() => assert([], ({ length }) => length !== 0)).toThrow();
  });

  testAssertLike(
    (value, message) => assert(value, () => false, message),
    ASSERT_MESSAGE,
    false,
  );
});
