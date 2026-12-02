import { describe, expect, it } from "@jest/globals";

import { AbstractCodePoint } from "./abstract-code-point";
import { codePointAt } from "./code-point-at";

class TestCodePoint extends AbstractCodePoint {}

describe(`function ${codePointAt.name}(string, pos, factory)`, () => {
  it("should instantiate a `CodePoint` for a BMP character at `pos`", () => {
    const point = codePointAt("abc", 1, (code) => new TestCodePoint(code));

    expect(point).toBeInstanceOf(TestCodePoint);
    expect(point?.value).toBe(0x62);
    expect(point?.length).toBe(1);
    expect(point?.toString()).toBe("b");
  });

  it("should instantiate a `CodePoint` with length `2` for a surrogate \
      pair", () => {
    const text = "a😀b";
    const emoji = codePointAt(text, 1, (code) => new TestCodePoint(code));
    const trailing = codePointAt(text, 2, (code) => new TestCodePoint(code));

    expect(emoji?.value).toBe(0x1f600);
    expect(emoji?.length).toBe(2);
    expect(emoji?.toString()).toBe("😀");

    expect(trailing?.value).toBe(0xde00);
    expect(trailing?.length).toBe(1);
  });

  it("should return `null` if `pos` is out of bounds", () => {
    expect(
      codePointAt("abc", -1, (code) => new TestCodePoint(code)),
    ).toBeNull();
    expect(codePointAt("abc", 3, (code) => new TestCodePoint(code))).toBeNull();
    expect(codePointAt("", 0, (code) => new TestCodePoint(code))).toBeNull();
  });
});
