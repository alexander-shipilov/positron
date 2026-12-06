import { describe, expect, it } from "@jest/globals";

import { CODE_POINT_BMP_LIMIT } from "./code-point-bmp-limit";
import { CODE_POINT_LIMIT } from "./code-point-limit";
import { getCodePointLength } from "./get-code-point-length";
import { toCodePoint } from "./to-code-point";

describe(`function ${getCodePointLength.name}(codePoint)`, () => {
  it("should return `1` for BMP code points", () => {
    expect(getCodePointLength(toCodePoint(0))).toBe(1);
    expect(getCodePointLength(toCodePoint(0x41))).toBe(1);
    expect(getCodePointLength(toCodePoint(CODE_POINT_BMP_LIMIT - 1))).toBe(1);
  });

  it("should return `2` for supplementary plane code points", () => {
    expect(getCodePointLength(toCodePoint(CODE_POINT_BMP_LIMIT))).toBe(2);
    expect(getCodePointLength(toCodePoint(0x1f600))).toBe(2);
    expect(getCodePointLength(toCodePoint(CODE_POINT_LIMIT - 1))).toBe(2);
  });
});
