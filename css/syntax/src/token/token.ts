import type { AtKeywordToken } from "./at-keyword-token";
import type { BadStringToken } from "./bad-string-token";
import type { BadUrlToken } from "./bad-url-token";
import type { CdcToken } from "./cdc-token";
import type { CdoToken } from "./cdo-token";
import type { ColonToken } from "./colon-token";
import type { CommaToken } from "./comma-token";
import type { DelimToken } from "./delim-token";
import type { DimensionToken } from "./dimension-token";
import type { FunctionToken } from "./function-token";
import type { HashToken } from "./hash-token";
import type { IdentToken } from "./ident-token";
import type { LeftCurlyBracketToken } from "./left-curly-bracket-token";
import type { LeftParenToken } from "./left-paren-token";
import type { LeftSquareBracketToken } from "./left-square-bracket-token";
import type { NumberToken } from "./number-token";
import type { PercentageToken } from "./percentage-token";
import type { RightCurlyBracketToken } from "./right-curly-bracket-token";
import type { RightParenToken } from "./right-paren-token";
import type { RightSquareBracketToken } from "./right-square-bracket-token";
import type { SemicolonToken } from "./semicolon-token";
import type { StringToken } from "./string-token";
import type { UnicodeRangeToken } from "./unicode-range-token";
import type { UrlToken } from "./url-token";
import type { WhitespaceToken } from "./whitespace-token";

/**
 * The {@link Token} type represents the union of bit-shifted discriminant
 * literals for all CSS Syntax Module Level 3 tokens.
 *
 * @public
 */
export type Token =
  | AtKeywordToken
  | BadStringToken
  | BadUrlToken
  | CdcToken
  | CdoToken
  | ColonToken
  | CommaToken
  | DelimToken
  | DimensionToken
  | FunctionToken
  | HashToken
  | IdentToken
  | LeftCurlyBracketToken
  | LeftParenToken
  | LeftSquareBracketToken
  | NumberToken
  | PercentageToken
  | RightCurlyBracketToken
  | RightParenToken
  | RightSquareBracketToken
  | SemicolonToken
  | StringToken
  | UnicodeRangeToken
  | UrlToken
  | WhitespaceToken;
