import { describe, expect, it } from "@jest/globals";

import { isIndexedLength } from "./is-indexed-length";

describe(`function ${isIndexedLength.name}(value)`, () => {
  it("should return `true` if `value` is an integer within \
      range `[0, 2 ** 53 - 1]`", () => {
    expect(isIndexedLength(0)).toBe(true);
    expect(isIndexedLength(1)).toBe(true);
    expect(isIndexedLength(Number.MAX_SAFE_INTEGER)).toBe(true);
  });

  it("should return `false` if `value` is not a number", () => {
    expect(isIndexedLength("a")).toBe(false);
  });

  it("should return `false` if `value` is not an integer", () => {
    expect(isIndexedLength(1.1)).toBe(false);
  });

  it("should return `false` if `value` is an integer less than `0`", () => {
    expect(isIndexedLength(-1)).toBe(false);
  });

  it("should return `false` if `value` is an integer greater \
      than `2 ** 53 - 1`", () => {
    expect(isIndexedLength(Number.MAX_SAFE_INTEGER + 1)).toBe(false);
  });
});
