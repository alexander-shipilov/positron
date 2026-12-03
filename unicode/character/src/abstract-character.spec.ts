import { describe, expect, it } from "@jest/globals";

import {
  CODE_POINT_BMP_LIMIT,
  CODE_POINT_LIMIT,
  toCodePoint,
} from "@positron/unicode-code-point";

import { AbstractCharacter } from "./abstract-character";

class TestCharacter extends AbstractCharacter {}

describe(`abstract class ${AbstractCharacter.name}`, () => {
  describe("new(value)", () => {
    it("should store `value` on the instance", () => {
      const char = new TestCharacter(toCodePoint(0x41));

      expect(char.value).toBe(0x41);
    });
  });

  describe(".length", () => {
    it("should return `1` for BMP code points", () => {
      expect(new TestCharacter(toCodePoint(0)).length).toBe(1);
      expect(new TestCharacter(toCodePoint(0x41)).length).toBe(1);
      expect(
        new TestCharacter(toCodePoint(CODE_POINT_BMP_LIMIT - 1)).length,
      ).toBe(1);
    });

    it("should return `2` for supplementary plane code points", () => {
      expect(new TestCharacter(toCodePoint(CODE_POINT_BMP_LIMIT)).length).toBe(
        2,
      );
      expect(new TestCharacter(toCodePoint(0x1f600)).length).toBe(2);
      expect(new TestCharacter(toCodePoint(CODE_POINT_LIMIT - 1)).length).toBe(
        2,
      );
    });
  });

  describe(".toString()", () => {
    it("should return the single-character string for `value`", () => {
      expect(new TestCharacter(toCodePoint(0x41)).toString()).toBe("A");
      expect(new TestCharacter(toCodePoint(0xffff)).toString()).toBe("\uffff");
      expect(new TestCharacter(toCodePoint(0x1f600)).toString()).toBe("😀");
      expect(
        new TestCharacter(toCodePoint(CODE_POINT_LIMIT - 1)).toString(),
      ).toBe(String.fromCodePoint(CODE_POINT_LIMIT - 1));
    });
  });
});
