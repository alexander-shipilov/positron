import type { CodePoint } from "@positron/unicode";

import type {
  AtKeywordTokenKind,
  BadStringTokenKind,
  BadUrlTokenKind,
  CdcTokenKind,
  CdoTokenKind,
  ColonTokenKind,
  CommaTokenKind,
  DelimTokenKind,
  DimensionTokenKind,
  FunctionTokenKind,
  HashTokenKind,
  IdentTokenKind,
  LeftCurlyBracketTokenKind,
  LeftParenTokenKind,
  LeftSquareBracketTokenKind,
  NumberTokenKind,
  PercentageTokenKind,
  RightCurlyBracketTokenKind,
  RightParenTokenKind,
  RightSquareBracketTokenKind,
  SemicolonTokenKind,
  StringTokenKind,
  UnicodeRangeTokenKind,
  UrlTokenKind,
  WhitespaceTokenKind,
} from "../token-kind/token-kind";

import type { CodePointsToken } from "./code-points-token";
import type { DimensionUnit } from "./dimension-unit";
import type { GenericToken } from "./generic-token";
import type { HashType } from "./hash-type";
import type { NumericalToken } from "./numerical-token";
import type { TypedNumericalToken } from "./typed-numerical-token";
import type { ValueToken } from "./value-token";

/**
 * The {@link DimensionToken} interface represents a CSS `<dimension-token>`
 * with a numeric magnitude, sign, type flag, and unit.
 *
 * @public
 */
export interface DimensionToken extends TypedNumericalToken<DimensionTokenKind> {
  /**
   * The {@link DimensionToken.unit} read-only property returns the non-empty
   * sequence of {@link @positron/unicode#CodePoint} values forming the
   * dimension unit.
   */
  readonly unit: DimensionUnit;
}

/**
 * The {@link HashToken} interface represents a CSS `<hash-token>` with a
 * {@link HashType} flag (`"id"` or `"unrestricted"`).
 *
 * @public
 */
export interface HashToken extends CodePointsToken<HashTokenKind> {
  /**
   * The {@link HashToken.hashType} read-only property returns the
   * {@link HashType} flag of this hash token.
   */
  readonly hashType: HashType;
}

/**
 * The {@link UnicodeRangeToken} interface represents a CSS
 * `<unicode-range-token>` spanning `[start, end]`.
 *
 * @public
 */
export interface UnicodeRangeToken extends GenericToken<UnicodeRangeTokenKind> {
  /**
   * The {@link UnicodeRangeToken.end} read-only property returns the inclusive
   * ending {@link @positron/unicode#CodePoint} of the range.
   */
  readonly end: CodePoint;

  /**
   * The {@link UnicodeRangeToken.start} read-only property returns the
   * inclusive starting {@link @positron/unicode#CodePoint} of the range.
   */
  readonly start: CodePoint;
}

/**
 * The {@link AtKeywordToken} type represents a CSS `<at-keyword-token>`.
 *
 * @public
 */
export type AtKeywordToken = CodePointsToken<AtKeywordTokenKind>;

/**
 * The {@link BadStringToken} type represents a CSS `<bad-string-token>`.
 *
 * @public
 */
export type BadStringToken = GenericToken<BadStringTokenKind>;

/**
 * The {@link BadUrlToken} type represents a CSS `<bad-url-token>`.
 *
 * @public
 */
export type BadUrlToken = GenericToken<BadUrlTokenKind>;

/**
 * The {@link CdcToken} type represents a CSS `<CDC-token>` (`-->`).
 *
 * @public
 */
export type CdcToken = GenericToken<CdcTokenKind>;

/**
 * The {@link CdoToken} type represents a CSS `<CDO-token>` (`<!--`).
 *
 * @public
 */
export type CdoToken = GenericToken<CdoTokenKind>;

/**
 * The {@link ColonToken} type represents a CSS `<colon-token>` (`:`).
 *
 * @public
 */
export type ColonToken = GenericToken<ColonTokenKind>;

/**
 * The {@link CommaToken} type represents a CSS `<comma-token>` (`,`).
 *
 * @public
 */
export type CommaToken = GenericToken<CommaTokenKind>;

/**
 * The {@link DelimToken} type represents a CSS `<delim-token>` carrying a
 * single {@link @positron/unicode#CodePoint}.
 *
 * @public
 */
export type DelimToken = ValueToken<DelimTokenKind, CodePoint>;

/**
 * The {@link FunctionToken} type represents a CSS `<function-token>`.
 *
 * @public
 */
export type FunctionToken = CodePointsToken<FunctionTokenKind>;

/**
 * The {@link IdentToken} type represents a CSS `<ident-token>`.
 *
 * @public
 */
export type IdentToken = CodePointsToken<IdentTokenKind>;

/**
 * The {@link LeftCurlyBracketToken} type represents a CSS `<{-token>`.
 *
 * @public
 */
export type LeftCurlyBracketToken = GenericToken<LeftCurlyBracketTokenKind>;

/**
 * The {@link LeftParenToken} type represents a CSS `<(-token>`.
 *
 * @public
 */
export type LeftParenToken = GenericToken<LeftParenTokenKind>;

/**
 * The {@link LeftSquareBracketToken} type represents a CSS `<[-token>`.
 *
 * @public
 */
export type LeftSquareBracketToken = GenericToken<LeftSquareBracketTokenKind>;

/**
 * The {@link NumberToken} type represents a CSS `<number-token>`.
 *
 * @public
 */
export type NumberToken = TypedNumericalToken<NumberTokenKind>;

/**
 * The {@link PercentageToken} type represents a CSS `<percentage-token>`.
 *
 * @public
 */
export type PercentageToken = NumericalToken<PercentageTokenKind>;

/**
 * The {@link RightCurlyBracketToken} type represents a CSS `<}-token>`.
 *
 * @public
 */
export type RightCurlyBracketToken = GenericToken<RightCurlyBracketTokenKind>;

/**
 * The {@link RightParenToken} type represents a CSS `<)-token>`.
 *
 * @public
 */
export type RightParenToken = GenericToken<RightParenTokenKind>;

/**
 * The {@link RightSquareBracketToken} type represents a CSS `<]-token>`.
 *
 * @public
 */
export type RightSquareBracketToken = GenericToken<RightSquareBracketTokenKind>;

/**
 * The {@link SemicolonToken} type represents a CSS `<semicolon-token>` (`;`).
 *
 * @public
 */
export type SemicolonToken = GenericToken<SemicolonTokenKind>;

/**
 * The {@link StringToken} type represents a CSS `<string-token>`.
 *
 * @public
 */
export type StringToken = CodePointsToken<StringTokenKind>;

/**
 * The {@link UrlToken} type represents a CSS `<url-token>`.
 *
 * @public
 */
export type UrlToken = CodePointsToken<UrlTokenKind>;

/**
 * The {@link WhitespaceToken} type represents a CSS `<whitespace-token>`.
 *
 * @public
 */
export type WhitespaceToken = GenericToken<WhitespaceTokenKind>;
