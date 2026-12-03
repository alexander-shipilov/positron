import { describe, expect, it } from "@jest/globals";

import {
  CODE_POINT_ASCII_LIMIT,
  CODE_POINT_BMP_LIMIT,
  CODE_POINT_LIMIT,
  toCodePoint,
} from "@positron/unicode-code-point";
import { stringify } from "@positron/utils";

import type { CodePointRange } from "./code-point-range";
import { CSS_CODE_POINT_RANGES } from "./__fixtures__/css-code-point-ranges";
import { CodePointClassifier } from "./code-point-classifier";

describe(`class ${CodePointClassifier.name}<TKey>`, () => {
  describe("new(ranges)", () => {
    it("should build an empty classifier when `ranges` is empty", () => {
      const classifier = new CodePointClassifier(new Map());

      expect(classifier.masks).toEqual({});
      expect(classifier.getMask(toCodePoint(0))).toBe(0);
      expect(classifier.getMask(toCodePoint(0x41))).toBe(0);
      expect(classifier.getMask(toCodePoint(CODE_POINT_ASCII_LIMIT))).toBe(0);
      expect(classifier.getMask(toCodePoint(CODE_POINT_LIMIT - 1))).toBe(0);
    });

    it("should support up to `32` distinct categories including the sign \
        bit", () => {
      const entries = Array.from(
        { length: 32 },
        (_, index): [string, CodePointRange[]] => [
          `Key${stringify(index)}`,
          [index],
        ],
      );

      const classifier = new CodePointClassifier(new Map(entries));

      expect(classifier.masks.Key0).toBe(1);
      expect(classifier.masks.Key31).toBe(1 << 31);
      expect(classifier.has(toCodePoint(0), "Key0")).toBe(true);
      expect(classifier.has(toCodePoint(31), "Key31")).toBe(true);
      expect(classifier.has(toCodePoint(30), "Key31")).toBe(false);
    });

    it("should throw `RangeError` if `ranges` contains more than `32` \
        entries", () => {
      const entries = Array.from(
        { length: 33 },
        (_, index): [string, CodePointRange[]] => [
          `Key${stringify(index)}`,
          [index],
        ],
      );

      expect(() => new CodePointClassifier(new Map(entries))).toThrow(
        RangeError,
      );
    });

    it("should throw `RangeError` if any range bound is invalid or \
        inverted", () => {
      expect(
        () => new CodePointClassifier(new Map([["Bad", [[-1, 0x10]]]])),
      ).toThrow(RangeError);
      expect(
        () =>
          new CodePointClassifier(
            new Map([["Bad", [[0x10, CODE_POINT_LIMIT]]]]),
          ),
      ).toThrow(RangeError);
      expect(
        () => new CodePointClassifier(new Map([["Bad", [[0x39, 0x30]]]])),
      ).toThrow(RangeError);
    });
  });

  describe(".getMask(codePoint)", () => {
    it("should combine bitmasks for overlapping and adjacent ranges across \
        ASCII and non-ASCII boundaries", () => {
      const classifier = new CodePointClassifier(
        new Map<string, CodePointRange[]>([
          ["A", [[0x7e, 0x81]]],
          ["B", [[0x7e, 0x80]]],
          ["C", [[0x80, 0x81]]],
          ["Max", [[CODE_POINT_BMP_LIMIT, CODE_POINT_LIMIT - 1]]],
        ]),
      );

      const { A, B, C, Max } = classifier.masks;

      expect(classifier.getMask(toCodePoint(0x7d))).toBe(0);
      expect(classifier.getMask(toCodePoint(0x7e))).toBe(A | B);
      expect(classifier.getMask(toCodePoint(0x7f))).toBe(A | B);
      expect(classifier.getMask(toCodePoint(0x80))).toBe(A | B | C);
      expect(classifier.getMask(toCodePoint(0x81))).toBe(A | C);
      expect(classifier.getMask(toCodePoint(0x82))).toBe(0);

      expect(classifier.getMask(toCodePoint(CODE_POINT_BMP_LIMIT - 1))).toBe(0);
      expect(classifier.getMask(toCodePoint(CODE_POINT_BMP_LIMIT))).toBe(Max);
      expect(classifier.getMask(toCodePoint(CODE_POINT_LIMIT - 1))).toBe(Max);
    });
  });

  describe(".has(codePoint, key) and .matches(codePoint, mask)", () => {
    it("should classify CSS syntax code points accurately", () => {
      const classifier = new CodePointClassifier(CSS_CODE_POINT_RANGES);
      const { Digit, Letter } = classifier.masks;

      const digit = toCodePoint(0x35); // '5'
      const hexUpper = toCodePoint(0x46); // 'F'
      const nonAsciiIdent = toCodePoint(0x1f600); // '😀'
      const whitespace = toCodePoint(0x0a); // '\n'

      expect(classifier.has(digit, "Digit")).toBe(true);
      expect(classifier.has(digit, "HexDigit")).toBe(true);
      expect(classifier.has(digit, "Ident")).toBe(true);
      expect(classifier.has(digit, "IdentStart")).toBe(false);
      expect(classifier.matches(digit, Digit | Letter)).toBe(true);

      expect(classifier.has(hexUpper, "Digit")).toBe(false);
      expect(classifier.has(hexUpper, "HexDigit")).toBe(true);
      expect(classifier.has(hexUpper, "UppercaseLetter")).toBe(true);
      expect(classifier.has(hexUpper, "Letter")).toBe(true);
      expect(classifier.has(hexUpper, "IdentStart")).toBe(true);

      expect(classifier.has(nonAsciiIdent, "NonAsciiIdent")).toBe(true);
      expect(classifier.has(nonAsciiIdent, "IdentStart")).toBe(true);
      expect(classifier.has(nonAsciiIdent, "Ident")).toBe(true);
      expect(classifier.matches(nonAsciiIdent, Digit | Letter)).toBe(false);

      expect(classifier.has(whitespace, "Newline")).toBe(true);
      expect(classifier.has(whitespace, "Whitespace")).toBe(true);
      expect(classifier.has(whitespace, "NonPrintable")).toBe(false);
    });
  });
});
