import type { Callable } from "@positron/utils";

import type { AtKeywordToken } from "./token/at-keyword-token";
import type { BadStringToken } from "./token/bad-string-token";
import type { BadUrlToken } from "./token/bad-url-token";
import type { CdcToken } from "./token/cdc-token";
import type { CdoToken } from "./token/cdo-token";
import type { ColonToken } from "./token/colon-token";
import type { CommaToken } from "./token/comma-token";
import type { DelimToken } from "./token/delim-token";
import type { FloatDimensionToken } from "./token/float-dimension-token";
import type { FloatNumberToken } from "./token/float-number-token";
import type { FunctionToken } from "./token/function-token";
import type { IdHashToken } from "./token/id-hash-token";
import type { IdentToken } from "./token/ident-token";
import type { IntegerDimensionToken } from "./token/integer-dimension-token";
import type { IntegerNumberToken } from "./token/integer-number-token";
import type { LeftCurlyBracketToken } from "./token/left-curly-bracket-token";
import type { LeftParenToken } from "./token/left-paren-token";
import type { LeftSquareBracketToken } from "./token/left-square-bracket-token";
import type { PercentageToken } from "./token/percentage-token";
import type { RightCurlyBracketToken } from "./token/right-curly-bracket-token";
import type { RightParenToken } from "./token/right-paren-token";
import type { RightSquareBracketToken } from "./token/right-square-bracket-token";
import type { SemicolonToken } from "./token/semicolon-token";
import type { StringToken } from "./token/string-token";
import type { UnicodeRangeToken } from "./token/unicode-range-token";
import type { UnrestrictedHashToken } from "./token/unrestricted-hash-token";
import type { UrlToken } from "./token/url-token";
import type { WhitespaceToken } from "./token/whitespace-token";

/**
 * The {@link TokenFactory} interface defines factory methods for constructing
 * each of the 28 concrete CSS Syntax Module Level 3 tokens.
 *
 * @public
 */
export interface TokenFactory {
  /**
   * The {@link TokenFactory.AtKeyword} read-only property represents a
   * function to create an instance of {@link AtKeywordToken}.
   */
  readonly AtKeyword: Callable<AtKeywordToken>;

  /**
   * The {@link TokenFactory.BadString} read-only property represents a
   * function to create an instance of {@link BadStringToken}.
   */
  readonly BadString: Callable<BadStringToken>;

  /**
   * The {@link TokenFactory.BadUrl} read-only property represents a function
   * to create an instance of {@link BadUrlToken}.
   */
  readonly BadUrl: Callable<BadUrlToken>;

  /**
   * The {@link TokenFactory.Cdc} read-only property represents a function to
   * create an instance of {@link CdcToken}.
   */
  readonly Cdc: Callable<CdcToken>;

  /**
   * The {@link TokenFactory.Cdo} read-only property represents a function to
   * create an instance of {@link CdoToken}.
   */
  readonly Cdo: Callable<CdoToken>;

  /**
   * The {@link TokenFactory.Colon} read-only property represents a function to
   * create an instance of {@link ColonToken}.
   */
  readonly Colon: Callable<ColonToken>;

  /**
   * The {@link TokenFactory.Comma} read-only property represents a function to
   * create an instance of {@link CommaToken}.
   */
  readonly Comma: Callable<CommaToken>;

  /**
   * The {@link TokenFactory.Delim} read-only property represents a function to
   * create an instance of {@link DelimToken}.
   */
  readonly Delim: Callable<DelimToken>;

  /**
   * The {@link TokenFactory.FloatDimension} read-only property represents a
   * function to create an instance of {@link FloatDimensionToken}.
   */
  readonly FloatDimension: Callable<FloatDimensionToken>;

  /**
   * The {@link TokenFactory.FloatNumber} read-only property represents a
   * function to create an instance of {@link FloatNumberToken}.
   */
  readonly FloatNumber: Callable<FloatNumberToken>;

  /**
   * The {@link TokenFactory.Function} read-only property represents a function
   * to create an instance of {@link FunctionToken}.
   */
  readonly Function: Callable<FunctionToken>;

  /**
   * The {@link TokenFactory.Ident} read-only property represents a function to
   * create an instance of {@link IdentToken}.
   */
  readonly Ident: Callable<IdentToken>;

  /**
   * The {@link TokenFactory.IdHash} read-only property represents a function to
   * create an instance of {@link IdHashToken}.
   */
  readonly IdHash: Callable<IdHashToken>;

  /**
   * The {@link TokenFactory.IntegerDimension} read-only property represents a
   * function to create an instance of {@link IntegerDimensionToken}.
   */
  readonly IntegerDimension: Callable<IntegerDimensionToken>;

  /**
   * The {@link TokenFactory.IntegerNumber} read-only property represents a
   * function to create an instance of {@link IntegerNumberToken}.
   */
  readonly IntegerNumber: Callable<IntegerNumberToken>;

  /**
   * The {@link TokenFactory.LeftCurlyBracket} read-only property represents a
   * function to create an instance of {@link LeftCurlyBracketToken}.
   */
  readonly LeftCurlyBracket: Callable<LeftCurlyBracketToken>;

  /**
   * The {@link TokenFactory.LeftParen} read-only property represents a
   * function to create an instance of {@link LeftParenToken}.
   */
  readonly LeftParen: Callable<LeftParenToken>;

  /**
   * The {@link TokenFactory.LeftSquareBracket} read-only property represents a
   * function to create an instance of {@link LeftSquareBracketToken}.
   */
  readonly LeftSquareBracket: Callable<LeftSquareBracketToken>;

  /**
   * The {@link TokenFactory.Percentage} read-only property represents a
   * function to create an instance of {@link PercentageToken}.
   */
  readonly Percentage: Callable<PercentageToken>;

  /**
   * The {@link TokenFactory.RightCurlyBracket} read-only property represents a
   * function to create an instance of {@link RightCurlyBracketToken}.
   */
  readonly RightCurlyBracket: Callable<RightCurlyBracketToken>;

  /**
   * The {@link TokenFactory.RightParen} read-only property represents a
   * function to create an instance of {@link RightParenToken}.
   */
  readonly RightParen: Callable<RightParenToken>;

  /**
   * The {@link TokenFactory.RightSquareBracket} read-only property represents
   * a function to create an instance of {@link RightSquareBracketToken}.
   */
  readonly RightSquareBracket: Callable<RightSquareBracketToken>;

  /**
   * The {@link TokenFactory.Semicolon} read-only property represents a
   * function to create an instance of {@link SemicolonToken}.
   */
  readonly Semicolon: Callable<SemicolonToken>;

  /**
   * The {@link TokenFactory.String} read-only property represents a function
   * to create an instance of {@link StringToken}.
   */
  readonly String: Callable<StringToken>;

  /**
   * The {@link TokenFactory.UnicodeRange} read-only property represents a
   * function to create an instance of {@link UnicodeRangeToken}.
   */
  readonly UnicodeRange: Callable<UnicodeRangeToken>;

  /**
   * The {@link TokenFactory.UnrestrictedHash} read-only property represents a
   * function to create an instance of {@link UnrestrictedHashToken}.
   */
  readonly UnrestrictedHash: Callable<UnrestrictedHashToken>;

  /**
   * The {@link TokenFactory.Url} read-only property represents a function to
   * create an instance of {@link UrlToken}.
   */
  readonly Url: Callable<UrlToken>;

  /**
   * The {@link TokenFactory.Whitespace} read-only property represents a
   * function to create an instance of {@link WhitespaceToken}.
   */
  readonly Whitespace: Callable<WhitespaceToken>;
}
