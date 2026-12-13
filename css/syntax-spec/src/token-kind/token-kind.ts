import type { AtKeywordTokenKind } from "./at-keyword-token-kind";
import type { BadStringTokenKind } from "./bad-string-token-kind";
import type { BadUrlTokenKind } from "./bad-url-token-kind";
import type { CdcTokenKind } from "./cdc-token-kind";
import type { CdoTokenKind } from "./cdo-token-kind";
import type { ColonTokenKind } from "./colon-token-kind";
import type { CommaTokenKind } from "./comma-token-kind";
import type { DelimTokenKind } from "./delim-token-kind";
import type { DimensionTokenKind } from "./dimension-token-kind";
import type { FunctionTokenKind } from "./function-token-kind";
import type { GenericHashTokenKind } from "./generic-hash-token-kind";
import type { GenericNumericTokenKind } from "./generic-numeric-token-kind";
import type { IdentTokenKind } from "./ident-token-kind";
import type { LeftCurlyBracketTokenKind } from "./left-curly-bracket-token-kind";
import type { LeftParenTokenKind } from "./left-paren-token-kind";
import type { LeftSquareBracketTokenKind } from "./left-square-bracket-token-kind";
import type { PercentageTokenKind } from "./percentage-token-kind";
import type { RightCurlyBracketTokenKind } from "./right-curly-bracket-token-kind";
import type { RightParenTokenKind } from "./right-paren-token-kind";
import type { RightSquareBracketTokenKind } from "./right-square-bracket-token-kind";
import type { SemicolonTokenKind } from "./semicolon-token-kind";
import type { StringTokenKind } from "./string-token-kind";
import type { UnicodeRangeTokenKind } from "./unicode-range-token-kind";
import type { UrlTokenKind } from "./url-token-kind";
import type { WhitespaceTokenKind } from "./whitespace-token-kind";

/**
 * The {@link TokenKind} type represents the union of bit-shifted discriminant
 * literals for all CSS Syntax Module Level 3 tokens.
 *
 * @public
 */
export type TokenKind =
  | AtKeywordTokenKind
  | BadStringTokenKind
  | BadUrlTokenKind
  | CdcTokenKind
  | CdoTokenKind
  | ColonTokenKind
  | CommaTokenKind
  | DelimTokenKind
  | DimensionTokenKind
  | FunctionTokenKind
  | GenericHashTokenKind
  | GenericNumericTokenKind
  | IdentTokenKind
  | LeftCurlyBracketTokenKind
  | LeftParenTokenKind
  | LeftSquareBracketTokenKind
  | PercentageTokenKind
  | RightCurlyBracketTokenKind
  | RightParenTokenKind
  | RightSquareBracketTokenKind
  | SemicolonTokenKind
  | StringTokenKind
  | UnicodeRangeTokenKind
  | UrlTokenKind
  | WhitespaceTokenKind;
