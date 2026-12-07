import { describe, expect, it } from "@jest/globals";

import type { Nullable, Nullish } from "@positron/utils";

import type { Character } from "../character/character";
import { CodePointStream } from "../code-point/code-point-stream";

import { InputStream } from "./input-stream";

describe(`class ${InputStream.name}`, () => {
  const createInput = (source: string) =>
    new InputStream(new CodePointStream(source));

  const toCode = (point: Nullable<Character>) =>
    point == null ? null : point.value;

  const toCodes = (points: readonly Nullish<Character>[]) => points.map(toCode);

  describe("new(stream, creator?)", () => {
    it("should create an instance if `stream` is empty", () => {
      const stream = createInput("");

      expect(stream).toBeInstanceOf(InputStream);
      expect(stream.source).toBe("");
    });

    it("should replace CRLF with a single LF if `source` contains CRLF", () => {
      const stream = createInput("a\r\nb\r\n\r\nc");

      expect(stream.lookahead(6).map((p) => (p === null ? null : p.value))) //
        .toEqual([0x61, 0x0a, 0x62, 0x0a, 0x0a, 0x63]);
    });

    it("should replace CR and FF with LF if `source` contains CR or FF", () => {
      expect(toCodes(createInput("a\rb").lookahead(3))) //
        .toEqual([0x61, 0x0a, 0x62]);
      expect(toCodes(createInput("a\fb").lookahead(3))) //
        .toEqual([0x61, 0x0a, 0x62]);
    });

    it("should replace NULL and lone surrogates with U+FFFD if `source` \
        contains them", () => {
      expect(toCodes(createInput("\u0000a").lookahead(2))) //
        .toEqual([0xfffd, 0x61]);
      expect(toCodes(createInput("\ud800a").lookahead(2))) //
        .toEqual([0xfffd, 0x61]);
      expect(toCodes(createInput("a\ud800").lookahead(2))) //
        .toEqual([0x61, 0xfffd]);
      expect(toCodes(createInput("\udc00a").lookahead(2))) //
        .toEqual([0xfffd, 0x61]);
      expect(toCodes(createInput("\udc00\ud800").lookahead(2))) //
        .toEqual([0xfffd, 0xfffd]);
    });
  });

  describe(".peek()", () => {
    it("should return the immediate next code point without consuming it if \
        the stream has unconsumed elements", () => {
      const stream = createInput("ab");

      expect(toCode(stream.peek())).toBe(0x61);
      expect(toCode(stream.peek())).toBe(0x61);
      expect(toCode(stream.consume())).toBe(0x61);
      expect(toCode(stream.peek())).toBe(0x62);
    });

    it("should return `null` if the stream is empty", () => {
      expect(createInput("").peek()).toBe(null);
    });

    it("should return the reconsumed code point if `.reconsume()` was called \
        beforehand", () => {
      const stream = createInput("ab");
      const first = stream.consume();

      stream.reconsume();
      expect(stream.peek()).toBe(first);
    });
  });

  describe(".index", () => {
    it("should track exact UTF-16 code unit offset across lookahead, CRLF, \
        surrogates, and reconsume", () => {
      const stream = createInput("a\r\n😀b");

      expect(stream.index).toBe(0);
      expect(stream.lookahead(4).map((p) => p?.value)) //
        .toEqual([0x61, 0x0a, 0x1f600, 0x62]);
      expect(stream.index).toBe(0);

      expect(stream.consume()?.value).toBe(0x61);
      expect(stream.index).toBe(1);

      expect(stream.consume()?.value).toBe(0x0a);
      expect(stream.index).toBe(3);

      expect(stream.reconsume()?.value).toBe(0x0a);
      expect(stream.index).toBe(1);

      expect(stream.consume()?.value).toBe(0x0a);
      expect(stream.consume()?.value).toBe(0x1f600);
      expect(stream.index).toBe(5);

      expect(stream.consume()?.value).toBe(0x62);
      expect(stream.index).toBe(6);

      expect(stream.consume()).toBeNull();
      expect(stream.index).toBe(6);
    });
  });
});
