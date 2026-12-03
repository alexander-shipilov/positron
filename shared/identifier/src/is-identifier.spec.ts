import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Identifier } from "./identifier";
import { isIdentifier } from "./is-identifier";
import { NOT_IDENTIFIERS } from "./not-identifiers";

describe(`function ${isIdentifier.name}(maybeIdentifier)`, () => {
  it("should return `true` for valid non-reserved identifier names", () => {
    expect(isIdentifier("foo")).toBe(true);
    expect(isIdentifier("$el")).toBe(true);
    expect(isIdentifier("_private1")).toBe(true);
    expect(isIdentifier("индекс")).toBe(true);
  });

  it("should return `false` for reserved keywords and literals", () => {
    for (const keyword of NOT_IDENTIFIERS) {
      expect(isIdentifier(keyword)).toBe(false);
    }
  });

  it("should return `false` for syntactically invalid strings", () => {
    expect(isIdentifier("")).toBe(false);
    expect(isIdentifier("123")).toBe(false);
    expect(isIdentifier("a-b")).toBe(false);
    expect(isIdentifier("a b")).toBe(false);
  });

  it("should narrow `string` to `Identifier`", () => {
    const value: string = "validName";

    if (isIdentifier(value)) {
      expectTypeOf(value).toEqualTypeOf<Identifier>();
    }
  });
});
