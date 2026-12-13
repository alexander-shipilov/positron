import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Identifier } from "./identifier";
import { NOT_IDENTIFIERS } from "./not-identifiers";
import { toIdentifier } from "./to-identifier";

describe(`function ${toIdentifier.name}(value)`, () => {
  it("should return `Identifier` type", () => {
    expectTypeOf(toIdentifier("foo")).toEqualTypeOf<Identifier>();
  });

  it("should return `value` narrowed to `Identifier` for valid \
      identifiers", () => {
    expect(toIdentifier("foo")).toBe("foo");
    expect(toIdentifier("$bar_1")).toBe("$bar_1");
    expect(toIdentifier("значения")).toBe("значения");
  });

  it("should throw `SyntaxError` for reserved keywords and literals", () => {
    for (const keyword of NOT_IDENTIFIERS) {
      expect(() => toIdentifier(keyword)).toThrow(SyntaxError);
    }
  });

  it("should throw `SyntaxError` for syntactically invalid strings", () => {
    expect(() => toIdentifier("")).toThrow(SyntaxError);
    expect(() => toIdentifier("1abc")).toThrow(SyntaxError);
    expect(() => toIdentifier("foo-bar")).toThrow(SyntaxError);
    expect(() => toIdentifier("foo bar")).toThrow(SyntaxError);
  });
});
