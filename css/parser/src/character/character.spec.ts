import { describe, expect, it } from "@jest/globals";

import type { CodePoint } from "@positron/unicode";

import { Character } from "./character";

describe(`class ${Character.name}`, () => {
  describe("new(value)", () => {
    it("should create an instance if `value` is a BMP code point", () => {
      expect(new Character(0x41 as CodePoint)).toBeInstanceOf(Character);
    });

    it("should create an instance if `value` is an astral code point", () => {
      expect(new Character(0x1f600 as CodePoint)).toBeInstanceOf(Character);
    });

    it("should create an instance if `value` is U+0000 (NULL)", () => {
      expect(new Character(0x00 as CodePoint)).toBeInstanceOf(Character);
    });
  });

  describe(".value", () => {
    it("should be equal to the constructor `value` argument", () => {
      expect(new Character(0x41 as CodePoint).value).toBe(0x41);
      expect(new Character(0x1f600 as CodePoint).value).toBe(0x1f600);
      expect(new Character(0x00 as CodePoint).value).toBe(0);
    });
  });

  describe(".length", () => {
    it("should be `1` if `value` is in the BMP (U+0000 to U+FFFF)", () => {
      expect(new Character(0x00 as CodePoint).length).toBe(1);
      expect(new Character(0x41 as CodePoint).length).toBe(1);
      expect(new Character(0xffff as CodePoint).length).toBe(1);
    });

    it("should be `2` if `value` is an astral code point (U+10000 or \
        greater)", () => {
      expect(new Character(0x10000 as CodePoint).length).toBe(2);
      expect(new Character(0x1f600 as CodePoint).length).toBe(2);
      expect(new Character(0x10ffff as CodePoint).length).toBe(2);
    });
  });

  describe("classification flags", () => {
    it("should classify ASCII digits (`0`–`9`)", () => {
      const char = new Character(0x35 as CodePoint);

      expect(char.isDigit).toBe(true);
      expect(char.isHexDigit).toBe(true);
      expect(char.isIdent).toBe(true);
      expect(char.isIdentStart).toBe(false);
      expect(char.isLetter).toBe(false);
    });

    it("should classify uppercase and lowercase hex and non-hex letters", () => {
      const upperHex = new Character(0x46 as CodePoint);
      const lowerNonHex = new Character(0x7a as CodePoint);

      expect(upperHex.isUppercaseLetter).toBe(true);
      expect(upperHex.isLowercaseLetter).toBe(false);
      expect(upperHex.isLetter).toBe(true);
      expect(upperHex.isHexDigit).toBe(true);
      expect(upperHex.isIdentStart).toBe(true);

      expect(lowerNonHex.isLowercaseLetter).toBe(true);
      expect(lowerNonHex.isUppercaseLetter).toBe(false);
      expect(lowerNonHex.isLetter).toBe(true);
      expect(lowerNonHex.isHexDigit).toBe(false);
      expect(lowerNonHex.isIdentStart).toBe(true);
    });

    it("should classify non-ASCII identifiers, whitespace, newlines, and \
        non-printable controls", () => {
      const emoji = new Character(0x1f600 as CodePoint);
      const newline = new Character(0x0a as CodePoint);
      const space = new Character(0x20 as CodePoint);
      const nul = new Character(0x00 as CodePoint);

      expect(emoji.isNonAsciiIdent).toBe(true);
      expect(emoji.isIdentStart).toBe(true);
      expect(emoji.isIdent).toBe(true);

      expect(newline.isNewline).toBe(true);
      expect(newline.isWhitespace).toBe(true);
      expect(newline.isNonPrintable).toBe(false);

      expect(space.isNewline).toBe(false);
      expect(space.isWhitespace).toBe(true);

      expect(nul.isNonPrintable).toBe(true);
    });
  });
});
