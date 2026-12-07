import { describe, expect, it } from "@jest/globals";

import { toCodePoint } from "@positron/unicode";

import { TOKEN_KIND } from "../token-kind/token-kind";
import { HASH_TYPE } from "../token/hash-type";
import { NUMERICAL_SIGN } from "../token/numerical-sign";
import { NUMERICAL_TYPE } from "../token/numerical-type";

import { GenericTokenFactory } from "./generic-token-factory";

describe(`class ${GenericTokenFactory.name}`, () => {
  const factory = new GenericTokenFactory();

  describe("stateless tokens", () => {
    it("should return frozen singleton tokens for all 14 stateless kinds", () => {
      expect(factory.BadString()).toEqual({ kind: TOKEN_KIND.BadString });
      expect(factory.BadString()).toBe(factory.BadString());

      expect(factory.BadUrl()).toEqual({ kind: TOKEN_KIND.BadUrl });
      expect(factory.BadUrl()).toBe(factory.BadUrl());

      expect(factory.Cdc()).toEqual({ kind: TOKEN_KIND.CDC });
      expect(factory.Cdc()).toBe(factory.Cdc());

      expect(factory.Cdo()).toEqual({ kind: TOKEN_KIND.CDO });
      expect(factory.Cdo()).toBe(factory.Cdo());

      expect(factory.Colon()).toEqual({ kind: TOKEN_KIND.Colon });
      expect(factory.Colon()).toBe(factory.Colon());

      expect(factory.Comma()).toEqual({ kind: TOKEN_KIND.Comma });
      expect(factory.Comma()).toBe(factory.Comma());

      expect(factory.LeftCurlyBracket()).toEqual({
        kind: TOKEN_KIND.LeftCurlyBracket,
      });
      expect(factory.LeftCurlyBracket()).toBe(factory.LeftCurlyBracket());

      expect(factory.LeftParen()).toEqual({ kind: TOKEN_KIND.LeftParen });
      expect(factory.LeftParen()).toBe(factory.LeftParen());

      expect(factory.LeftSquareBracket()).toEqual({
        kind: TOKEN_KIND.LeftSquareBracket,
      });
      expect(factory.LeftSquareBracket()).toBe(factory.LeftSquareBracket());

      expect(factory.RightCurlyBracket()).toEqual({
        kind: TOKEN_KIND.RightCurlyBracket,
      });
      expect(factory.RightCurlyBracket()).toBe(factory.RightCurlyBracket());

      expect(factory.RightParen()).toEqual({ kind: TOKEN_KIND.RightParen });
      expect(factory.RightParen()).toBe(factory.RightParen());

      expect(factory.RightSquareBracket()).toEqual({
        kind: TOKEN_KIND.RightSquareBracket,
      });
      expect(factory.RightSquareBracket()).toBe(factory.RightSquareBracket());

      expect(factory.Semicolon()).toEqual({ kind: TOKEN_KIND.Semicolon });
      expect(factory.Semicolon()).toBe(factory.Semicolon());

      expect(factory.Whitespace()).toEqual({ kind: TOKEN_KIND.Whitespace });
      expect(factory.Whitespace()).toBe(factory.Whitespace());
    });
  });

  describe("value tokens", () => {
    it("should create `AtKeyword`, `Function`, `Ident`, `String`, and `Url` \
        tokens", () => {
      const value = [toCodePoint(0x61), toCodePoint(0x62)];

      expect(factory.AtKeyword(value)) //
        .toEqual({ kind: TOKEN_KIND.AtKeyword, value });
      expect(factory.Function(value)) //
        .toEqual({ kind: TOKEN_KIND.Function, value });
      expect(factory.Ident(value)) //
        .toEqual({ kind: TOKEN_KIND.Ident, value });
      expect(factory.String(value)) //
        .toEqual({ kind: TOKEN_KIND.String, value });
      expect(factory.Url(value)) //
        .toEqual({ kind: TOKEN_KIND.Url, value });
    });

    it("should create `Delim`, `Hash`, and `UnicodeRange` tokens", () => {
      const a = toCodePoint(0x61);
      const z = toCodePoint(0x7a);

      expect(factory.Delim(a)).toEqual({
        kind: TOKEN_KIND.Delim,
        value: a,
      });
      expect(factory.Hash([a], HASH_TYPE.Id)).toEqual({
        hashType: HASH_TYPE.Id,
        kind: TOKEN_KIND.Hash,
        value: [a],
      });
      expect(factory.UnicodeRange(a, z)).toEqual({
        end: z,
        kind: TOKEN_KIND.UnicodeRange,
        start: a,
      });
    });

    it("should create `Number`, `Percentage`, and `Dimension` tokens", () => {
      const px = [toCodePoint(0x70), toCodePoint(0x78)] as const;

      expect(factory.Number(42, NUMERICAL_SIGN.Plus, NUMERICAL_TYPE.Integer)) //
        .toEqual({
          kind: TOKEN_KIND.Number,
          numericalType: NUMERICAL_TYPE.Integer,
          sign: NUMERICAL_SIGN.Plus,
          value: 42,
        });
      expect(factory.Percentage(50, null)).toEqual({
        kind: TOKEN_KIND.Percentage,
        sign: null,
        value: 50,
      });
      expect(
        factory.Dimension(1.5, NUMERICAL_SIGN.Minus, NUMERICAL_TYPE.Number, px),
      ).toEqual({
        kind: TOKEN_KIND.Dimension,
        numericalType: NUMERICAL_TYPE.Number,
        sign: NUMERICAL_SIGN.Minus,
        unit: px,
        value: 1.5,
      });
    });
  });
});
