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
import { TOKEN_KIND } from "../token-kind/token-kind";

import type { TokenFactory } from "./token-factory";

const BAD_STRING: BadStringToken = Object.freeze({
  kind: TOKEN_KIND.BadString,
});

const BAD_URL: BadUrlToken = Object.freeze({
  kind: TOKEN_KIND.BadUrl,
});

const CDC: CdcToken = Object.freeze({
  kind: TOKEN_KIND.CDC,
});

const CDO: CdoToken = Object.freeze({
  kind: TOKEN_KIND.CDO,
});

const COLON: ColonToken = Object.freeze({
  kind: TOKEN_KIND.Colon,
});

const COMMA: CommaToken = Object.freeze({
  kind: TOKEN_KIND.Comma,
});

const LEFT_CURLY_BRACKET: LeftCurlyBracketToken = Object.freeze({
  kind: TOKEN_KIND.LeftCurlyBracket,
});

const LEFT_PAREN: LeftParenToken = Object.freeze({
  kind: TOKEN_KIND.LeftParen,
});

const LEFT_SQUARE_BRACKET: LeftSquareBracketToken = Object.freeze({
  kind: TOKEN_KIND.LeftSquareBracket,
});

const RIGHT_CURLY_BRACKET: RightCurlyBracketToken = Object.freeze({
  kind: TOKEN_KIND.RightCurlyBracket,
});

const RIGHT_PAREN: RightParenToken = Object.freeze({
  kind: TOKEN_KIND.RightParen,
});

const RIGHT_SQUARE_BRACKET: RightSquareBracketToken = Object.freeze({
  kind: TOKEN_KIND.RightSquareBracket,
});

const SEMICOLON: SemicolonToken = Object.freeze({
  kind: TOKEN_KIND.Semicolon,
});

const WHITESPACE: WhitespaceToken = Object.freeze({
  kind: TOKEN_KIND.Whitespace,
});

/**
 * The {@link GenericTokenFactory} class provides a default
 * {@link TokenFactory} implementation creating plain frozen CSS token
 * objects and reusing singleton instances for stateless tokens.
 *
 * @public
 */
export class GenericTokenFactory implements TokenFactory {
  /**
   * {@inheritDoc TokenFactory.AtKeyword}
   */
  public AtKeyword(value: CodePoint[]): AtKeywordToken {
    return { kind: TOKEN_KIND.AtKeyword, value };
  }

  /**
   * {@inheritDoc TokenFactory.BadString}
   */
  public BadString(): BadStringToken {
    return BAD_STRING;
  }

  /**
   * {@inheritDoc TokenFactory.BadUrl}
   */
  public BadUrl(): BadUrlToken {
    return BAD_URL;
  }

  /**
   * {@inheritDoc TokenFactory.Cdc}
   */
  public Cdc(): CdcToken {
    return CDC;
  }

  /**
   * {@inheritDoc TokenFactory.Cdo}
   */
  public Cdo(): CdoToken {
    return CDO;
  }

  /**
   * {@inheritDoc TokenFactory.Colon}
   */
  public Colon(): ColonToken {
    return COLON;
  }

  /**
   * {@inheritDoc TokenFactory.Comma}
   */
  public Comma(): CommaToken {
    return COMMA;
  }

  /**
   * {@inheritDoc TokenFactory.Delim}
   */
  public Delim(value: CodePoint): DelimToken {
    return { kind: TOKEN_KIND.Delim, value };
  }

  /**
   * {@inheritDoc TokenFactory.Dimension}
   */
  public Dimension(
    value: number,
    sign: Nullish<NumericalSign>,
    numericalType: NumericalType,
    unit: DimensionUnit,
  ): DimensionToken {
    return { kind: TOKEN_KIND.Dimension, numericalType, sign, unit, value };
  }

  /**
   * {@inheritDoc TokenFactory.Function}
   */
  public Function(value: CodePoint[]): FunctionToken {
    return { kind: TOKEN_KIND.Function, value };
  }

  /**
   * {@inheritDoc TokenFactory.Hash}
   */
  public Hash(value: CodePoint[], hashType: HashType): HashToken {
    return { hashType, kind: TOKEN_KIND.Hash, value };
  }

  /**
   * {@inheritDoc TokenFactory.Ident}
   */
  public Ident(value: CodePoint[]): IdentToken {
    return { kind: TOKEN_KIND.Ident, value };
  }

  /**
   * {@inheritDoc TokenFactory.LeftCurlyBracket}
   */
  public LeftCurlyBracket(): LeftCurlyBracketToken {
    return LEFT_CURLY_BRACKET;
  }

  /**
   * {@inheritDoc TokenFactory.LeftParen}
   */
  public LeftParen(): LeftParenToken {
    return LEFT_PAREN;
  }

  /**
   * {@inheritDoc TokenFactory.LeftSquareBracket}
   */
  public LeftSquareBracket(): LeftSquareBracketToken {
    return LEFT_SQUARE_BRACKET;
  }

  /**
   * {@inheritDoc TokenFactory.Number}
   */
  public Number(
    value: number,
    sign: Nullish<NumericalSign>,
    numericalType: NumericalType,
  ): NumberToken {
    return { kind: TOKEN_KIND.Number, numericalType, sign, value };
  }

  /**
   * {@inheritDoc TokenFactory.Percentage}
   */
  public Percentage(
    value: number,
    sign: Nullish<NumericalSign>,
  ): PercentageToken {
    return { kind: TOKEN_KIND.Percentage, sign, value };
  }

  /**
   * {@inheritDoc TokenFactory.RightCurlyBracket}
   */
  public RightCurlyBracket(): RightCurlyBracketToken {
    return RIGHT_CURLY_BRACKET;
  }

  /**
   * {@inheritDoc TokenFactory.RightParen}
   */
  public RightParen(): RightParenToken {
    return RIGHT_PAREN;
  }

  /**
   * {@inheritDoc TokenFactory.RightSquareBracket}
   */
  public RightSquareBracket(): RightSquareBracketToken {
    return RIGHT_SQUARE_BRACKET;
  }

  /**
   * {@inheritDoc TokenFactory.Semicolon}
   */
  public Semicolon(): SemicolonToken {
    return SEMICOLON;
  }

  /**
   * {@inheritDoc TokenFactory.String}
   */
  public String(value: readonly CodePoint[]): StringToken {
    return { kind: TOKEN_KIND.String, value };
  }

  /**
   * {@inheritDoc TokenFactory.UnicodeRange}
   */
  public UnicodeRange(start: CodePoint, end: CodePoint): UnicodeRangeToken {
    return { end, kind: TOKEN_KIND.UnicodeRange, start };
  }

  /**
   * {@inheritDoc TokenFactory.Url}
   */
  public Url(value: readonly CodePoint[]): UrlToken {
    return { kind: TOKEN_KIND.Url, value };
  }

  /**
   * {@inheritDoc TokenFactory.Whitespace}
   */
  public Whitespace(): WhitespaceToken {
    return WHITESPACE;
  }
}
