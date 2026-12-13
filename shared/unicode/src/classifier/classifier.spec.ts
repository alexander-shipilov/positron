import { describe, expect, it } from "@jest/globals";

import { stringify } from "@positron/utils";

import { CODE_POINT_ASCII_LIMIT } from "../code-point/code-point-ascii-limit";
import { CODE_POINT_LIMIT } from "../code-point/code-point-limit";
import { toCodePoint } from "../code-point/to-code-point";

import type { ClassifierRange } from "./classifier-range";
import { Classifier } from "./classifier";

describe(`class ${Classifier.name}<TKey>`, () => {
  describe("new(ranges)", () => {
    it("should build an empty classifier when `ranges` is empty", () => {
      const classifier = new Classifier(new Map());

      expect(classifier.MASKS).toEqual({});
    });

    it("should support up to `32` distinct categories including the sign \
        bit", () => {
      const entries = Array.from(
        { length: 32 },
        (_, index): [string, ClassifierRange[]] => [
          `Key${stringify(index)}`,
          [index],
        ],
      );
      const classifier = new Classifier(new Map(entries));

      expect(classifier.MASKS.Key0).toBe(1);
      expect(classifier.MASKS.Key31).toBe(1 << 31);
    });

    it("should throw `RangeError` if `ranges` contains more than `32` \
        entries", () => {
      const entries = Array.from(
        { length: 33 },
        (_, index): [string, ClassifierRange[]] => [
          `Key${stringify(index)}`,
          [index],
        ],
      );

      expect(() => new Classifier(new Map(entries))).toThrow(RangeError);
    });

    it("should throw `RangeError` if any range bound is invalid or \
        inverted", () => {
      expect(
        () => new Classifier(new Map([["Bad", [[-1, 0x10]]]])), //
      ).toThrow(RangeError);
      expect(
        () => new Classifier(new Map([["Bad", [[0x10, CODE_POINT_LIMIT]]]])),
      ).toThrow(RangeError);
      expect(
        () => new Classifier(new Map([["Bad", [[0x39, 0x30]]]])), //
      ).toThrow(RangeError);
    });
  });

  describe(".matches(codePoint, mask)", () => {
    it("should match single code points and inclusive ranges in ASCII", () => {
      const classifier = new Classifier(
        new Map([
          ["Digit", [[0x30, 0x39]]],
          ["Underscore", [0x5f]],
        ]),
      );
      const { Digit, Underscore } = classifier.MASKS;

      expect(classifier.matches(toCodePoint(0x2f), Digit)).toBe(false);
      expect(classifier.matches(toCodePoint(0x30), Digit)).toBe(true);
      expect(classifier.matches(toCodePoint(0x35), Digit)).toBe(true);
      expect(classifier.matches(toCodePoint(0x39), Digit)).toBe(true);
      expect(classifier.matches(toCodePoint(0x3a), Digit)).toBe(false);

      expect(classifier.matches(toCodePoint(0x5f), Underscore)).toBe(true);
      expect(classifier.matches(toCodePoint(0x5f), Digit)).toBe(false);
    });

    it("should match combined bitmasks across overlapping categories", () => {
      const classifier = new Classifier(
        new Map([
          [
            "HexDigit",
            [
              [0x30, 0x39],
              [0x41, 0x46],
            ],
          ],
          ["Upper", [[0x41, 0x5a]]],
        ]),
      );
      const { HexDigit, Upper } = classifier.MASKS;

      expect(classifier.matches(toCodePoint(0x41), HexDigit)).toBe(true);
      expect(classifier.matches(toCodePoint(0x41), Upper)).toBe(true);
      expect(classifier.matches(toCodePoint(0x5a), HexDigit)).toBe(false);
      expect(classifier.matches(toCodePoint(0x5a), HexDigit | Upper)).toBe(
        true,
      );
    });

    it("should correctly classify ranges crossing the `0x7F` / `0x80` \
        ASCII boundary", () => {
      const classifier = new Classifier(
        new Map([["CrossBoundary", [[0x7e, 0x81]]]]),
      );
      const { CrossBoundary } = classifier.MASKS;

      expect(classifier.matches(toCodePoint(0x7d), CrossBoundary)).toBe(false);
      expect(classifier.matches(toCodePoint(0x7e), CrossBoundary)).toBe(true);
      expect(
        classifier.matches(
          toCodePoint(CODE_POINT_ASCII_LIMIT - 1),
          CrossBoundary,
        ),
      ).toBe(true);
      expect(
        classifier.matches(toCodePoint(CODE_POINT_ASCII_LIMIT), CrossBoundary),
      ).toBe(true);
      expect(classifier.matches(toCodePoint(0x81), CrossBoundary)).toBe(true);
      expect(classifier.matches(toCodePoint(0x82), CrossBoundary)).toBe(false);
    });

    it("should match non-ASCII ranges including supplementary planes and \
        `0x10FFFF`", () => {
      const classifier = new Classifier(
        new Map([
          ["Cyrillic", [[0x0410, 0x044f]]],
          ["Emoji", [[0x1f600, 0x1f64f]]],
          ["MaxPoint", [CODE_POINT_LIMIT - 1]],
        ]),
      );
      const { Cyrillic, Emoji, MaxPoint } = classifier.MASKS;

      expect(classifier.matches(toCodePoint(0x040f), Cyrillic)).toBe(false);
      expect(classifier.matches(toCodePoint(0x0410), Cyrillic)).toBe(true);
      expect(classifier.matches(toCodePoint(0x042f), Cyrillic)).toBe(true);
      expect(classifier.matches(toCodePoint(0x0450), Cyrillic)).toBe(false);

      expect(classifier.matches(toCodePoint(0x1f600), Emoji)).toBe(true);
      expect(classifier.matches(toCodePoint(0x1f600), Cyrillic)).toBe(false);

      expect(
        classifier.matches(toCodePoint(CODE_POINT_LIMIT - 1), MaxPoint),
      ).toBe(true);
      expect(
        classifier.matches(toCodePoint(CODE_POINT_LIMIT - 2), MaxPoint),
      ).toBe(false);
    });

    it("should return `false` when `mask` is `0` or has no non-ASCII \
        ranges", () => {
      const classifier = new Classifier(
        new Map([["AsciiOnly", [[0x41, 0x5a]]]]),
      );
      const { AsciiOnly } = classifier.MASKS;

      expect(classifier.matches(toCodePoint(0x41), 0)).toBe(false);
      expect(classifier.matches(toCodePoint(0x0410), 0)).toBe(false);
      expect(classifier.matches(toCodePoint(0x0410), AsciiOnly)).toBe(false);
    });
  });
});
