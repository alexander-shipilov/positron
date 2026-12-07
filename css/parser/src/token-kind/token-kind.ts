import type { TokenKindAtKeyword } from "./token-kind-at-keyword";
import type { TokenKindBadString } from "./token-kind-bad-string";
import type { TokenKindBadUrl } from "./token-kind-bad-url";
import type { TokenKindCdc } from "./token-kind-cdc";
import type { TokenKindCdo } from "./token-kind-cdo";
import type { TokenKindColon } from "./token-kind-colon";
import type { TokenKindComma } from "./token-kind-comma";
import type { TokenKindDelim } from "./token-kind-delim";
import type { TokenKindDimension } from "./token-kind-dimension";
import type { TokenKindFunction } from "./token-kind-function";
import type { TokenKindHash } from "./token-kind-hash";
import type { TokenKindIdent } from "./token-kind-ident";
import type { TokenKindLeftCurlyBracket } from "./token-kind-left-curly-bracket";
import type { TokenKindLeftParen } from "./token-kind-left-paren";
import type { TokenKindLeftSquareBracket } from "./token-kind-left-square-bracket";
import type { TokenKindNumber } from "./token-kind-number";
import type { TokenKindPercentage } from "./token-kind-percentage";
import type { TokenKindRightCurlyBracket } from "./token-kind-right-curly-bracket";
import type { TokenKindRightParen } from "./token-kind-right-paren";
import type { TokenKindRightSquareBracket } from "./token-kind-right-square-bracket";
import type { TokenKindSemicolon } from "./token-kind-semicolon";
import type { TokenKindString } from "./token-kind-string";
import type { TokenKindUnicodeRange } from "./token-kind-unicode-range";
import type { TokenKindUrl } from "./token-kind-url";
import type { TokenKindWhitespace } from "./token-kind-whitespace";

/**
 * The {@link TokenKind} type represents the union of discriminant string
 * literals for all CSS Syntax Module Level 3 tokens.
 *
 * @public
 */
export type TokenKind =
  | TokenKindAtKeyword
  | TokenKindBadString
  | TokenKindBadUrl
  | TokenKindCdc
  | TokenKindCdo
  | TokenKindColon
  | TokenKindComma
  | TokenKindDelim
  | TokenKindDimension
  | TokenKindFunction
  | TokenKindHash
  | TokenKindIdent
  | TokenKindLeftCurlyBracket
  | TokenKindLeftParen
  | TokenKindLeftSquareBracket
  | TokenKindNumber
  | TokenKindPercentage
  | TokenKindRightCurlyBracket
  | TokenKindRightParen
  | TokenKindRightSquareBracket
  | TokenKindSemicolon
  | TokenKindString
  | TokenKindUnicodeRange
  | TokenKindUrl
  | TokenKindWhitespace;

/**
 * The {@link TOKEN_KIND} constant defines frozen discriminant string literals
 * for all CSS Syntax Module Level 3 tokens.
 *
 * @public
 */
export const TOKEN_KIND = Object.freeze({
  AtKeyword: "at-keyword",
  BadString: "bad-string",
  BadUrl: "bad-url",
  CDC: "CDC",
  CDO: "CDO",
  Colon: "colon",
  Comma: "comma",
  Delim: "delim",
  Dimension: "dimension",
  Function: "function",
  Hash: "hash",
  Ident: "ident",
  LeftCurlyBracket: "{",
  LeftParen: "(",
  LeftSquareBracket: "[",
  Number: "number",
  Percentage: "percentage",
  RightCurlyBracket: "}",
  RightParen: ")",
  RightSquareBracket: "]",
  Semicolon: "semicolon",
  String: "string",
  UnicodeRange: "unicode-range",
  Url: "url",
  Whitespace: "whitespace",
} as const satisfies Record<string, TokenKind>);
