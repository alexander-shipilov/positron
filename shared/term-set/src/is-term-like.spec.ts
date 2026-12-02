import { describe, expect, it } from "@jest/globals";

import { isTermLike } from "./is-term-like";

describe(`function ${isTermLike.name}(value)`, () => {
  it("should return `true` if `value` is a non-empty string and does not \
      begin or end with whitespace characters", () => {
    expect(isTermLike("foo")).toBe(true);
    expect(isTermLike("foo bar")).toBe(true);
  });

  it("should return `false` if `value` is an empty string or a string that \
      begins or ends with whitespace characters", () => {
    expect(isTermLike("")).toBe(false);
    expect(isTermLike(" foo")).toBe(false);
    expect(isTermLike("foo ")).toBe(false);
    expect(isTermLike(" foo ")).toBe(false);
  });
});
