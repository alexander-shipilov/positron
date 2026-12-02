import { describe, expect, it } from "@jest/globals";

import { AbstractCodePoint } from "./abstract-code-point";
import { CODE_POINT_LIMIT } from "./code-point-limit";
import { toCode } from "./to-code";

class TestCodePoint extends AbstractCodePoint {}

describe(`class ${AbstractCodePoint.name}`, () => {
  it("should store `value` and return UTF-16 length `1` for BMP code \
      points", () => {
    const ascii = new TestCodePoint(toCode(0x41));
    const bmpMax = new TestCodePoint(toCode(0xffff));

    expect(ascii.value).toBe(0x41);
    expect(ascii.length).toBe(1);
    expect(ascii.toString()).toBe("A");

    expect(bmpMax.value).toBe(0xffff);
    expect(bmpMax.length).toBe(1);
    expect(bmpMax.toString()).toBe("\uffff");
  });

  it("should return UTF-16 length `2` for supplementary plane code \
      points", () => {
    const emoji = new TestCodePoint(toCode(0x1f600));
    const max = new TestCodePoint(toCode(CODE_POINT_LIMIT - 1));

    expect(emoji.value).toBe(0x1f600);
    expect(emoji.length).toBe(2);
    expect(emoji.toString()).toBe("😀");

    expect(max.length).toBe(2);
    expect(max.toString()).toBe(String.fromCodePoint(CODE_POINT_LIMIT - 1));
  });
});
