import { describe, expect, it } from "@jest/globals";

import { isIdentifierString } from "./is-identifier-string";
import { NOT_IDENTIFIERS } from "./not-identifiers";

describe(`function ${isIdentifierString.name}(maybeIdentifierString)`, () => {
  it("should return `true` for valid ASCII and Unicode identifier \
      names", () => {
    expect(isIdentifierString("foo")).toBe(true);
    expect(isIdentifierString("$")).toBe(true);
    expect(isIdentifierString("_")).toBe(true);
    expect(isIdentifierString("_foo123$")).toBe(true);
    expect(isIdentifierString("π")).toBe(true);
    expect(isIdentifierString("переменная_1")).toBe(true);
    expect(isIdentifierString("a\u200c\u200d")).toBe(true);
  });

  it("should return `true` for reserved words that match identifier \
      syntax", () => {
    for (const keyword of NOT_IDENTIFIERS) {
      expect(isIdentifierString(keyword)).toBe(true);
    }
  });

  it("should return `false` for empty strings, leading digits, or illegal \
      characters", () => {
    expect(isIdentifierString("")).toBe(false);
    expect(isIdentifierString("1abc")).toBe(false);
    expect(isIdentifierString("0")).toBe(false);
    expect(isIdentifierString("foo-bar")).toBe(false);
    expect(isIdentifierString("foo.bar")).toBe(false);
    expect(isIdentifierString("foo bar")).toBe(false);
    expect(isIdentifierString("foo\n")).toBe(false);
  });
});
