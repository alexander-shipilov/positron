import type {
  AtKeywordToken,
  BadStringToken,
  BadUrlToken,
  CdcToken,
  CdoToken,
  ColonToken,
  CommaToken,
  DelimToken,
  DimensionToken,
  FunctionToken,
  HashToken,
  IdentToken,
  LeftCurlyBracketToken,
  LeftParenToken,
  LeftSquareBracketToken,
  NumberToken,
  PercentageToken,
  RightCurlyBracketToken,
  RightParenToken,
  RightSquareBracketToken,
  SemicolonToken,
  StringToken,
  UnicodeRangeToken,
  UrlToken,
  WhitespaceToken,
} from "./tokens";

/**
 * The {@link Token} type represents the discriminated union of all 25
 * concrete CSS Syntax Module Level 3 token interfaces.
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
