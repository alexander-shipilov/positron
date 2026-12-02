import { describe, expect, it } from "@jest/globals";

import type { Nullable } from "@positron/types";

import { testAssertLike } from "../__tests__/test-assert-like";

import { ASSERT_NULL_LIKE_MESSAGE, assertNullLike } from "./assert-null-like";

describe(`function ${assertNullLike.name}(value, message?)`, () => {
  it("should return `value` if `value` is null-like", () => {
    expect(assertNullLike(null)).toBe(null);
    expect(assertNullLike(undefined)).toBe(undefined);
  });

  it("should throw if `value` is not null-like", () => {
    expect(() => assertNullLike(1)).toThrow();
  });

  testAssertLike(
    assertNullLike,
    ASSERT_NULL_LIKE_MESSAGE,
    1 as Nullable<number>,
  );
});
