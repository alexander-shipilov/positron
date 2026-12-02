import { describe, expect, it } from "@jest/globals";

import { stringify } from "@positron/utils";

import type { CodeRange } from "./code-range";
import { CssCodePoint } from "./__fixtures__/css-code-point";
import { CODE_POINT_LIMIT } from "./code-point-limit";
import { compileCodePointFlags } from "./compile-code-point-flags";
import { toCode } from "./to-code";

describe(`function ${compileCodePointFlags.name}(ranges)`, () => {
  it("should return `0` for all code points when `ranges` is empty", () => {
    const [flags, getFlags] = compileCodePointFlags(new Map());

    expect(flags).toEqual({});
    expect(getFlags(toCode(0))).toBe(0);
    expect(getFlags(toCode(0x41))).toBe(0);
    expect(getFlags(toCode(0x80))).toBe(0);
    expect(getFlags(toCode(CODE_POINT_LIMIT - 1))).toBe(0);
  });

  it("should combine bitmasks for overlapping and adjacent ranges across \
      ASCII and non-ASCII boundaries", () => {
    const [Flags, getFlags] = compileCodePointFlags(
      new Map<string, CodeRange[]>([
        ["A", [[0x7e, 0x81]]],
        ["B", [[0x7e, 0x80]]],
        ["C", [[0x80, 0x81]]],
        ["Max", [[0x10000, CODE_POINT_LIMIT - 1]]],
      ]),
    );

    expect(getFlags(toCode(0x7d))).toBe(0);
    expect(getFlags(toCode(0x7e))).toBe(Flags.A | Flags.B);
    expect(getFlags(toCode(0x7f))).toBe(Flags.A | Flags.B);
    expect(getFlags(toCode(0x80))).toBe(Flags.A | Flags.B | Flags.C);
    expect(getFlags(toCode(0x81))).toBe(Flags.A | Flags.C);
    expect(getFlags(toCode(0x82))).toBe(0);

    expect(getFlags(toCode(0xffff))).toBe(0);
    expect(getFlags(toCode(0x10000))).toBe(Flags.Max);
    expect(getFlags(toCode(CODE_POINT_LIMIT - 1))).toBe(Flags.Max);
  });

  it("should support up to `32` distinct keys including the sign bit", () => {
    const entries = Array.from(
      { length: 32 },
      (_, index): [string, CodeRange[]] => [`Key${stringify(index)}`, [index]],
    );

    const [Flags, getFlags] = compileCodePointFlags(new Map(entries));

    expect(Flags.Key0).toBe(1);
    expect(Flags.Key31).toBe(1 << 31);
    expect((getFlags(toCode(0)) & Flags.Key0) !== 0).toBe(true);
    expect((getFlags(toCode(31)) & Flags.Key31) !== 0).toBe(true);
    expect((getFlags(toCode(30)) & Flags.Key31) !== 0).toBe(false);
  });

  it("should throw `RangeError` if `ranges` contains more than `32` \
      entries", () => {
    const entries = Array.from(
      { length: 33 },
      (_, index): [string, CodeRange[]] => [`Key${stringify(index)}`, [index]],
    );

    expect(() => compileCodePointFlags(new Map(entries))).toThrow(RangeError);
  });

  it("should classify CSS syntax code points accurately in \
      `CssCodePoint`", () => {
    const digit = new CssCodePoint(toCode(0x35)); // '5'
    const hexUpper = new CssCodePoint(toCode(0x46)); // 'F'
    const nonAsciiIdent = new CssCodePoint(toCode(0x1f600)); // '😀'
    const whitespace = new CssCodePoint(toCode(0x0a)); // '\n'

    expect(digit.isDigit).toBe(true);
    expect(digit.isHexDigit).toBe(true);
    expect(digit.isIdent).toBe(true);
    expect(digit.isIdentStart).toBe(false);
    expect(digit.isLetter).toBe(false);

    expect(hexUpper.isDigit).toBe(false);
    expect(hexUpper.isHexDigit).toBe(true);
    expect(hexUpper.isUppercaseLetter).toBe(true);
    expect(hexUpper.isLetter).toBe(true);
    expect(hexUpper.isIdentStart).toBe(true);

    expect(nonAsciiIdent.length).toBe(2);
    expect(nonAsciiIdent.isNonAsciiIdent).toBe(true);
    expect(nonAsciiIdent.isIdentStart).toBe(true);
    expect(nonAsciiIdent.isIdent).toBe(true);

    expect(whitespace.isNewline).toBe(true);
    expect(whitespace.isWhitespace).toBe(true);
    expect(whitespace.isNonPrintable).toBe(false);
  });
});
