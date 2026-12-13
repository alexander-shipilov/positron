import { describe, expect, it } from "@jest/globals";

import { isIndex } from "./is-index";
import { MAX_INDEXED_LENGTH } from "./max-indexed-length";

describe(`function ${isIndex.name}(value)`, () => {
  it("should return `true` if `value` is an integer within \
      range `[0, 2 ** 53 - 1)`", () => {
    expect(isIndex(0)).toBe(true);
    expect(isIndex(1)).toBe(true);
    expect(isIndex(MAX_INDEXED_LENGTH - 1)).toBe(true);
  });

  it("should return `false` if `value` is not a number", () => {
    expect(isIndex("")).toBe(false);
    expect(isIndex(null)).toBe(false);
    expect(isIndex(1n)).toBe(false);
  });

  it("should return `false` if `value` is not an integer", () => {
    expect(isIndex(1.1)).toBe(false);
  });

  it("should return `false` if `value` is an integer less than `0`", () => {
    expect(isIndex(-1)).toBe(false);
  });

  it("should return `false` if `value` is an integer greater \
      than `2 ** 53 - 2`", () => {
    expect(isIndex(MAX_INDEXED_LENGTH)).toBe(false);
  });
});
