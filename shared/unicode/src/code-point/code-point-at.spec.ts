import { describe, expect, it } from "@jest/globals";
import { expectTypeOf } from "expect-type";

import type { Optional } from "@positron/utils";

import type { CodePoint } from "./code-point";
import { codePointAt } from "./code-point-at";

describe(`function ${codePointAt.name}(str, pos)`, () => {
  it("should return the `CodePoint` for a BMP character at `pos`", () => {
    const point = codePointAt("abc", 1);

    expect(point).toBe(0x62);
    expectTypeOf(point).toEqualTypeOf<Optional<CodePoint>>();
  });

  it("should return the full scalar `CodePoint` at the start of a \
      surrogate pair", () => {
    const text = "a😀b";

    expect(codePointAt(text, 1)).toBe(0x1f600);
    expect(codePointAt(text, 2)).toBe(0xde00);
  });

  it("should return `undefined` if `pos` is out of bounds", () => {
    expect(codePointAt("abc", -1)).toBeUndefined();
    expect(codePointAt("abc", 3)).toBeUndefined();
    expect(codePointAt("", 0)).toBeUndefined();
  });
});
