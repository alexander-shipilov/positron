import { describe, expect, it } from "@jest/globals";

import type { CodePoint } from "@positron/unicode";
import { testStream } from "@positron/data-structures";
import { toCodePoint } from "@positron/unicode";

import type { Token } from "../token/token";
import { CodePointStream } from "../code-point/code-point-stream";
import { InputStream } from "../input-stream/input-stream";
import { GenericTokenFactory } from "../token-factory/generic-token-factory";
import { TOKEN_KIND } from "../token-kind/token-kind";
import { HASH_TYPE } from "../token/hash-type";
import { NUMERICAL_SIGN } from "../token/numerical-sign";
import { NUMERICAL_TYPE } from "../token/numerical-type";

import { TokenStream } from "./token-stream";

describe(`class ${TokenStream.name}`, () => {
  const toCodePoints = (text: string): CodePoint[] =>
    Array.from(text, (ch) => toCodePoint(ch.codePointAt(0) ?? 0));

  const factory = new GenericTokenFactory();

  const createTokenizer = (source: string, unicodeRangesAllowed = false) =>
    new TokenStream(new InputStream(new CodePointStream(source)), {
      factory,
      unicodeRangesAllowed,
    });

  const tokenize = (source: string, unicodeRangesAllowed = false): Token[] => {
    const stream = createTokenizer(source, unicodeRangesAllowed);
    const tokens: Token[] = [];

    for (const [token] of stream) {
      tokens.push(token);
    }

    return tokens;
  };

  testStream(
    (items: readonly Token[]) => createTokenizer(":".repeat(items.length)),
    (count): Token[] => Array.from({ length: count }, () => factory.Colon()),
  );

  describe("punctuation, whitespace, comments, and CDO/CDC", () => {
    it("should return `null` on empty input or comment-only input", () => {
      expect(tokenize("")).toEqual([]);
      expect(tokenize("/* comment */")).toEqual([]);
      expect(tokenize("/* first *//* second */")).toEqual([]);
    });

    it("should record a parse error and return `null` on unclosed comment at \
        EOF", () => {
      const stream = createTokenizer("/* unclosed");

      expect(stream.consume()).toBeNull();
      expect(stream.errors).toHaveLength(1);
    });

    it("should collapse consecutive whitespace into a single `Whitespace` \
        token", () => {
      expect(tokenize(" \t\n\r\n\f ")).toEqual([
        { kind: TOKEN_KIND.Whitespace },
      ]);
    });

    it("should tokenize punctuation tokens and `CDO`/`CDC`", () => {
      expect(tokenize(": , ; { } ( ) [ ] <!-- -->")).toEqual([
        { kind: TOKEN_KIND.Colon },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Comma },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Semicolon },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.LeftCurlyBracket },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.RightCurlyBracket },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.LeftParen },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.RightParen },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.LeftSquareBracket },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.RightSquareBracket },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.CDO },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.CDC },
      ]);
    });

    it("should not consume the character following `CDC` (`-->`)", () => {
      expect(tokenize("<!--a -->b")).toEqual([
        { kind: TOKEN_KIND.CDO },
        { kind: TOKEN_KIND.Ident, value: toCodePoints("a") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.CDC },
        { kind: TOKEN_KIND.Ident, value: toCodePoints("b") },
      ]);
    });
  });

  describe("identifiers, at-keywords, functions, and hashes", () => {
    it("should tokenize `Ident`, `AtKeyword`, and `Function` tokens", () => {
      expect(tokenize("color --var _id @media @a1 @--at rgb(")).toEqual([
        { kind: TOKEN_KIND.Ident, value: toCodePoints("color") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Ident, value: toCodePoints("--var") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Ident, value: toCodePoints("_id") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.AtKeyword, value: toCodePoints("media") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.AtKeyword, value: toCodePoints("a1") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.AtKeyword, value: toCodePoints("--at") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Function, value: toCodePoints("rgb") },
      ]);
    });

    it("should decode hex and character escapes and consume trailing \
        whitespace after hex escapes", () => {
      expect(tokenize("a\\41 b \\:hover \\000000 \\110000")).toEqual([
        { kind: TOKEN_KIND.Ident, value: toCodePoints("aAb") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Ident, value: toCodePoints(":hover") },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Ident,
          value: [0xfffd as CodePoint, 0xfffd as CodePoint],
        },
      ]);
    });

    it("should fallback invalid `@` to `Delim` and replace trailing backslash \
        escape at EOF with `U+FFFD`", () => {
      const stream = createTokenizer("@ @123 a\\");
      const tokens = Array.from(stream, ([token]) => token);

      expect(tokens).toEqual([
        { kind: TOKEN_KIND.Delim, value: 0x40 },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Delim, value: 0x40 },
        {
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Integer,
          sign: null,
          value: 123,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Ident,
          value: [0x61 as CodePoint, 0xfffd as CodePoint],
        },
      ]);
      expect(stream.errors).toHaveLength(1);
    });

    it("should tokenize `Hash` tokens with `Id` vs `Unrestricted` flags and \
        fallback lone `#` to `Delim`", () => {
      expect(tokenize("#main #--var #123 #")).toEqual([
        {
          hashType: HASH_TYPE.Id,
          kind: TOKEN_KIND.Hash,
          value: toCodePoints("main"),
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          hashType: HASH_TYPE.Id,
          kind: TOKEN_KIND.Hash,
          value: toCodePoints("--var"),
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          hashType: HASH_TYPE.Unrestricted,
          kind: TOKEN_KIND.Hash,
          value: toCodePoints("123"),
        },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Delim, value: 0x23 },
      ]);
    });
  });

  describe("numbers, percentages, and dimensions", () => {
    it("should tokenize integers, decimals, signs, and exponents", () => {
      expect(tokenize("42 +10 -3.5 .25 1e3 2.5e-2")).toEqual([
        {
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Integer,
          sign: null,
          value: 42,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Integer,
          sign: NUMERICAL_SIGN.Plus,
          value: 10,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Number,
          sign: NUMERICAL_SIGN.Minus,
          value: -3.5,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Number,
          sign: null,
          value: 0.25,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Number,
          sign: null,
          value: 1000,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Number,
          sign: null,
          value: 0.025,
        },
      ]);
    });

    it("should tokenize `Percentage` and `Dimension` tokens", () => {
      expect(tokenize("50% -12.5% 16px +2rem")).toEqual([
        {
          kind: TOKEN_KIND.Percentage,
          sign: null,
          value: 50,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Percentage,
          sign: NUMERICAL_SIGN.Minus,
          value: -12.5,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Dimension,
          numericalType: NUMERICAL_TYPE.Integer,
          sign: null,
          unit: toCodePoints("px"),
          value: 16,
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Dimension,
          numericalType: NUMERICAL_TYPE.Integer,
          sign: NUMERICAL_SIGN.Plus,
          unit: toCodePoints("rem"),
          value: 2,
        },
      ]);
    });

    it("should distinguish `--10px` as `Ident`, split `5.px`, and fallback \
        lone `+`/`-`/`.` to `Delim`", () => {
      expect(tokenize("--10px 5.px + - .")).toEqual([
        { kind: TOKEN_KIND.Ident, value: toCodePoints("--10px") },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Integer,
          sign: null,
          value: 5,
        },
        { kind: TOKEN_KIND.Delim, value: 0x2e },
        { kind: TOKEN_KIND.Ident, value: toCodePoints("px") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Delim, value: 0x2b },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Delim, value: 0x2d },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Delim, value: 0x2e },
      ]);
    });
  });

  describe("strings, urls, and unicode-range", () => {
    it("should tokenize single- and double-quoted strings with escapes and \
        escaped newlines", () => {
      expect(tokenize('"hello" \'world\' "a\\"b" "line\\\ncont"')).toEqual([
        { kind: TOKEN_KIND.String, value: toCodePoints("hello") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.String, value: toCodePoints("world") },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.String, value: toCodePoints('a"b') },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.String, value: toCodePoints("linecont") },
      ]);
    });

    it("should close string and record parse error on trailing backslash at \
        EOF", () => {
      const stream = createTokenizer('"abc\\');

      expect(stream.consume()).toEqual({
        kind: TOKEN_KIND.String,
        value: toCodePoints("abc"),
      });
      expect(stream.errors).toHaveLength(1);
      expect(stream.consume()).toBeNull();
    });

    it("should return `BadString` and record error on unescaped newline in \
        string", () => {
      const stream = createTokenizer('"broken\nnext');

      expect(stream.consume()).toEqual({ kind: TOKEN_KIND.BadString });
      expect(stream.errors).toHaveLength(1);
      expect(stream.consume()).toEqual({ kind: TOKEN_KIND.Whitespace });
      expect(stream.consume()).toEqual({
        kind: TOKEN_KIND.Ident,
        value: toCodePoints("next"),
      });
    });

    it("should tokenize unquoted `Url`, quoted `url(...)` as `Function`, \
        and invalid URLs as `BadUrl`", () => {
      expect(
        tokenize(
          "url() url( https://example.com ) url(a\\ b.png) url('quoted.png') \
url(a b \\) c) url(a\"b) url(unclosed",
        ),
      ).toEqual([
        { kind: TOKEN_KIND.Url, value: [] },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Url,
          value: toCodePoints("https://example.com"),
        },
        { kind: TOKEN_KIND.Whitespace },
        {
          kind: TOKEN_KIND.Url,
          value: toCodePoints("a b.png"),
        },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.Function, value: toCodePoints("url") },
        { kind: TOKEN_KIND.String, value: toCodePoints("quoted.png") },
        { kind: TOKEN_KIND.RightParen },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.BadUrl },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.BadUrl },
        { kind: TOKEN_KIND.Whitespace },
        { kind: TOKEN_KIND.BadUrl },
      ]);
    });

    it("should tokenize `UnicodeRange` only when `unicodeRangesAllowed` is \
        enabled", () => {
      expect(tokenize("U+41 U+0041-005A u+1f6??", true)).toEqual([
        { end: 0x41, kind: TOKEN_KIND.UnicodeRange, start: 0x41 },
        { kind: TOKEN_KIND.Whitespace },
        { end: 0x5a, kind: TOKEN_KIND.UnicodeRange, start: 0x41 },
        { kind: TOKEN_KIND.Whitespace },
        { end: 0x1f6ff, kind: TOKEN_KIND.UnicodeRange, start: 0x1f600 },
      ]);

      expect(tokenize("U+41", false)).toEqual([
        { kind: TOKEN_KIND.Ident, value: toCodePoints("U") },
        {
          kind: TOKEN_KIND.Number,
          numericalType: "integer",
          sign: "+",
          value: 41,
        },
      ]);
    });
  });
});
