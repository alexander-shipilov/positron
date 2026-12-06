import { describe, expect, it } from "@jest/globals";

import { CODE_POINT_BMP_LIMIT } from "./code-point/code-point-bmp-limit";
import { CODE_POINT_LIMIT } from "./code-point/code-point-limit";
import { toCodePoint } from "./code-point/to-code-point";
import { GenericCharacter } from "./generic-character";

describe(`class ${GenericCharacter.name}`, () => {
  describe("new(value)", () => {
    it("should store `value` on the instance", () => {
      expect(new GenericCharacter(toCodePoint(0x41)).value).toBe(0x41);
    });
  });

  describe(".length", () => {
    it("should return `1` for BMP code points", () => {
      expect(new GenericCharacter(toCodePoint(0)).length) //
        .toBe(1);
      expect(new GenericCharacter(toCodePoint(0x41)).length) //
        .toBe(1);
      expect(new GenericCharacter(toCodePoint(CODE_POINT_BMP_LIMIT - 1)).length) //
        .toBe(1);
    });

    it("should return `2` for supplementary plane code points", () => {
      expect(new GenericCharacter(toCodePoint(CODE_POINT_BMP_LIMIT)).length) //
        .toBe(2);
      expect(new GenericCharacter(toCodePoint(0x1f600)).length) //
        .toBe(2);
      expect(new GenericCharacter(toCodePoint(CODE_POINT_LIMIT - 1)).length) //
        .toBe(2);
    });
  });

  describe(".toString()", () => {
    it("should return the single-character string for `value`", () => {
      expect(new GenericCharacter(toCodePoint(0x41)).toString()) //
        .toBe("A");
      expect(new GenericCharacter(toCodePoint(0xffff)).toString()) //
        .toBe("\uffff");
      expect(new GenericCharacter(toCodePoint(0x1f600)).toString()) //
        .toBe("😀");
      expect(new GenericCharacter(toCodePoint(CODE_POINT_LIMIT - 1)).toString()) //
        .toBe(String.fromCodePoint(CODE_POINT_LIMIT - 1));
    });
  });
});
