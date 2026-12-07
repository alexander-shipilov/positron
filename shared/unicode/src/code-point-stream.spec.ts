import { describe, expect, it } from "@jest/globals";

import { testStream } from "@positron/stream";

import type { CodePoint } from "./code-point/code-point";
import { CodePointStream } from "./code-point-stream";
import { toCodePoint } from "./code-point/to-code-point";

describe(`class ${CodePointStream.name}`, () => {
  testStream(
    (items: readonly CodePoint[]) =>
      new CodePointStream(
        items.map((item) => String.fromCodePoint(item)).join(""),
      ),
    (count): CodePoint[] =>
      Array.from({ length: count }, (_, index) => toCodePoint(0x61 + index)),
  );

  describe("new(source)", () => {
    it("should yield full supplementary code points without splitting \
        surrogate pairs", () => {
      const stream = new CodePointStream("a😀b");

      expect(stream.index).toBe(0);
      expect(stream.peek()).toBe(0x61);
      expect(stream.peek(1)).toBe(0x1f600);
      expect(stream.peek(2)).toBe(0x62);
      expect(stream.peek(3)).toBeNull();
      expect(stream.index).toBe(0);

      expect(stream.consume()).toBe(0x61);
      expect(stream.index).toBe(1);

      expect(stream.consume()).toBe(0x1f600);
      expect(stream.index).toBe(3);

      expect(stream.reconsume()).toBe(0x1f600);
      expect(stream.index).toBe(1);

      expect(stream.consume()).toBe(0x1f600);
      expect(stream.index).toBe(3);

      expect(stream.consume()).toBe(0x62);
      expect(stream.index).toBe(4);

      expect(stream.consume()).toBeNull();
      expect(stream.index).toBe(4);
    });
  });
});
