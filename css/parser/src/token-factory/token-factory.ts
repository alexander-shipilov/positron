import type { CodePoint } from "@positron/unicode";
import type { Nullish } from "@positron/utils";

import type { AtKeywordToken } from "../token/at-keyword-token";
import type { BadStringToken } from "../token/bad-string-token";
import type { BadUrlToken } from "../token/bad-url-token";
import type { CdcToken } from "../token/cdc-token";
import type { CdoToken } from "../token/cdo-token";
import type { ColonToken } from "../token/colon-token";
import type { CommaToken } from "../token/comma-token";
import type { DelimToken } from "../token/delim-token";
import type { DimensionToken } from "../token/dimension-token";
import type { DimensionUnit } from "../token/dimension-unit";
import type { FunctionToken } from "../token/function-token";
import type { HashToken } from "../token/hash-token";
import type { HashType } from "../token/hash-type";
import type { IdentToken } from "../token/ident-token";
import type { LeftCurlyBracketToken } from "../token/left-curly-bracket-token";
import type { LeftParenToken } from "../token/left-paren-token";
import type { LeftSquareBracketToken } from "../token/left-square-bracket-token";
import type { NumberToken } from "../token/number-token";
import type { NumericalSign } from "../token/numerical-sign";
import type { NumericalType } from "../token/numerical-type";
import type { PercentageToken } from "../token/percentage-token";
import type { RightCurlyBracketToken } from "../token/right-curly-bracket-token";
import type { RightParenToken } from "../token/right-paren-token";
import type { RightSquareBracketToken } from "../token/right-square-bracket-token";
import type { SemicolonToken } from "../token/semicolon-token";
import type { StringToken } from "../token/string-token";
import type { UnicodeRangeToken } from "../token/unicode-range-token";
import type { UrlToken } from "../token/url-token";
import type { WhitespaceToken } from "../token/whitespace-token";

/**
 * The {@link TokenFactory} interface defines factory methods for constructing
 * each of the 25 concrete CSS Syntax Module Level 3 tokens.
 *
 * @public
 */
export interface TokenFactory {
  /**
   * The {@link TokenFactory.AtKeyword} method creates an
   * {@link AtKeywordToken}.
   *
   * @param value - The identifier code points following `@`.
   *
   * @returns A new {@link AtKeywordToken}.
   */
  AtKeyword(value: CodePoint[]): AtKeywordToken;

  /**
   * The {@link TokenFactory.BadString} method creates a
   * {@link BadStringToken}.
   *
   * @returns A {@link BadStringToken}.
   */
  BadString(): BadStringToken;

  /**
   * The {@link TokenFactory.BadUrl} method creates a {@link BadUrlToken}.
   *
   * @returns A {@link BadUrlToken}.
   */
  BadUrl(): BadUrlToken;

  /**
   * The {@link TokenFactory.Cdc} method creates a {@link CdcToken}.
   *
   * @returns A {@link CdcToken}.
   */
  Cdc(): CdcToken;

  /**
   * The {@link TokenFactory.Cdo} method creates a {@link CdoToken}.
   *
   * @returns A {@link CdoToken}.
   */
  Cdo(): CdoToken;

  /**
   * The {@link TokenFactory.Colon} method creates a {@link ColonToken}.
   *
   * @returns A {@link ColonToken}.
   */
  Colon(): ColonToken;

  /**
   * The {@link TokenFactory.Comma} method creates a {@link CommaToken}.
   *
   * @returns A {@link CommaToken}.
   */
  Comma(): CommaToken;

  /**
   * The {@link TokenFactory.Delim} method creates a {@link DelimToken}.
   *
   * @param value - The single delimiter code point.
   *
   * @returns A new {@link DelimToken}.
   */
  Delim(value: CodePoint): DelimToken;

  /**
   * The {@link TokenFactory.Dimension} method creates a
   * {@link DimensionToken}.
   *
   * @param value - The numeric magnitude.
   *
   * @param sign - The explicit sign character, or `null` if omitted.
   *
   * @param numericalType - The numeric type flag (`"integer"` or `"number"`).
   *
   * @param unit - The non-empty sequence of unit code points.
   *
   * @returns A new {@link DimensionToken}.
   */
  Dimension(
    value: number,
    sign: Nullish<NumericalSign>,
    numericalType: NumericalType,
    unit: DimensionUnit,
  ): DimensionToken;

  /**
   * The {@link TokenFactory.Function} method creates a {@link FunctionToken}.
   *
   * @param value - The function name code points preceding `(`.
   *
   * @returns A new {@link FunctionToken}.
   */
  Function(value: CodePoint[]): FunctionToken;

  /**
   * The {@link TokenFactory.Hash} method creates a {@link HashToken}.
   *
   * @param value - The hash name code points following `#`.
   *
   * @param hashType - The hash type flag (`"id"` or `"unrestricted"`).
   *
   * @returns A new {@link HashToken}.
   */
  Hash(value: CodePoint[], hashType: HashType): HashToken;

  /**
   * The {@link TokenFactory.Ident} method creates an {@link IdentToken}.
   *
   * @param value - The identifier code points.
   *
   * @returns A new {@link IdentToken}.
   */
  Ident(value: CodePoint[]): IdentToken;

  /**
   * The {@link TokenFactory.LeftCurlyBracket} method creates a
   * {@link LeftCurlyBracketToken}.
   *
   * @returns A {@link LeftCurlyBracketToken}.
   */
  LeftCurlyBracket(): LeftCurlyBracketToken;

  /**
   * The {@link TokenFactory.LeftParen} method creates a
   * {@link LeftParenToken}.
   *
   * @returns A {@link LeftParenToken}.
   */
  LeftParen(): LeftParenToken;

  /**
   * The {@link TokenFactory.LeftSquareBracket} method creates a
   * {@link LeftSquareBracketToken}.
   *
   * @returns A {@link LeftSquareBracketToken}.
   */
  LeftSquareBracket(): LeftSquareBracketToken;

  /**
   * The {@link TokenFactory.Number} method creates a {@link NumberToken}.
   *
   * @param value - The numeric magnitude.
   *
   * @param sign - The explicit sign character, or `null` if omitted.
   *
   * @param numericalType - The numeric type flag (`"integer"` or `"number"`).
   *
   * @returns A new {@link NumberToken}.
   */
  Number(
    value: number,
    sign: Nullish<NumericalSign>,
    numericalType: NumericalType,
  ): NumberToken;

  /**
   * The {@link TokenFactory.Percentage} method creates a
   * {@link PercentageToken}.
   *
   * @param value - The numeric magnitude.
   *
   * @param sign - The explicit sign character, or `null` if omitted.
   *
   * @returns A new {@link PercentageToken}.
   */
  Percentage(value: number, sign: Nullish<NumericalSign>): PercentageToken;

  /**
   * The {@link TokenFactory.RightCurlyBracket} method creates a
   * {@link RightCurlyBracketToken}.
   *
   * @returns A {@link RightCurlyBracketToken}.
   */
  RightCurlyBracket(): RightCurlyBracketToken;

  /**
   * The {@link TokenFactory.RightParen} method creates a
   * {@link RightParenToken}.
   *
   * @returns A {@link RightParenToken}.
   */
  RightParen(): RightParenToken;

  /**
   * The {@link TokenFactory.RightSquareBracket} method creates a
   * {@link RightSquareBracketToken}.
   *
   * @returns A {@link RightSquareBracketToken}.
   */
  RightSquareBracket(): RightSquareBracketToken;

  /**
   * The {@link TokenFactory.Semicolon} method creates a
   * {@link SemicolonToken}.
   *
   * @returns A {@link SemicolonToken}.
   */
  Semicolon(): SemicolonToken;

  /**
   * The {@link TokenFactory.String} method creates a {@link StringToken}.
   *
   * @param value - The decoded string code points.
   *
   * @returns A new {@link StringToken}.
   */
  String(value: CodePoint[]): StringToken;

  /**
   * The {@link TokenFactory.UnicodeRange} method creates a
   * {@link UnicodeRangeToken}.
   *
   * @param start - The inclusive starting code point of the range.
   *
   * @param end - The inclusive ending code point of the range.
   *
   * @returns A new {@link UnicodeRangeToken}.
   */
  UnicodeRange(start: CodePoint, end: CodePoint): UnicodeRangeToken;

  /**
   * The {@link TokenFactory.Url} method creates a {@link UrlToken}.
   *
   * @param value - The decoded URL code points.
   *
   * @returns A new {@link UrlToken}.
   */
  Url(value: CodePoint[]): UrlToken;

  /**
   * The {@link TokenFactory.Whitespace} method creates a
   * {@link WhitespaceToken}.
   *
   * @returns A {@link WhitespaceToken}.
   */
  Whitespace(): WhitespaceToken;
}
