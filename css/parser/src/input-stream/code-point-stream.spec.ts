import { describe, expect, it } from "@jest/globals";

import type { CodePoint } from "@positron/unicode";
import { testStream } from "@positron/stream";
import { toCodePoint } from "@positron/unicode";

import { CodePointStream } from "./code-point-stream";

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
    it("should replace CRLF, CR, FF, NULL, and isolated surrogates", () => {
      expect(new CodePointStream("a\r\nb\r\n\r\nc").lookahead(6)).toEqual([
        0x61, 0x0a, 0x62, 0x0a, 0x0a, 0x63,
      ]);
      expect(new CodePointStream("a\rb").lookahead(3)).toEqual([
        0x61, 0x0a, 0x62,
      ]);
      expect(new CodePointStream("a\fb").lookahead(3)).toEqual([
        0x61, 0x0a, 0x62,
      ]);
      expect(new CodePointStream("\u0000a").lookahead(2)).toEqual([
        0xfffd, 0x61,
      ]);
      expect(new CodePointStream("\ud800a").lookahead(2)).toEqual([
        0xfffd, 0x61,
      ]);
      expect(new CodePointStream("a\ud800").lookahead(2)).toEqual([
        0x61, 0xfffd,
      ]);
      expect(new CodePointStream("\udc00a").lookahead(2)).toEqual([
        0xfffd, 0x61,
      ]);
      expect(new CodePointStream("\udc00\ud800").lookahead(2)).toEqual([
        0xfffd, 0xfffd,
      ]);
    });
  });

  describe(".index", () => {
    it("should track exact UTF-16 code unit offset across lookahead, CRLF, \
        surrogates, and reconsume", () => {
      const stream = new CodePointStream("a\r\n😀b");

      expect(stream.index).toBe(0);
      expect(stream.lookahead(4)).toEqual([0x61, 0x0a, 0x1f600, 0x62]);
      expect(stream.index).toBe(0);

      expect(stream.consume()).toBe(0x61);
      expect(stream.index).toBe(1);

      expect(stream.consume()).toBe(0x0a);
      expect(stream.index).toBe(3);

      expect(stream.reconsume()).toBe(0x0a);
      expect(stream.index).toBe(1);

      expect(stream.consume()).toBe(0x0a);
      expect(stream.consume()).toBe(0x1f600);
      expect(stream.index).toBe(5);

      expect(stream.consume()).toBe(0x62);
      expect(stream.index).toBe(6);

      expect(stream.consume()).toBeNull();
      expect(stream.index).toBe(6);
    });
  });
});
