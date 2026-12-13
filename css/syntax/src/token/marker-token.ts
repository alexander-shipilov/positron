import type { BadStringToken } from "./bad-string-token";
import type { BadUrlToken } from "./bad-url-token";
import type { CdcToken } from "./cdc-token";
import type { CdoToken } from "./cdo-token";
import type { ColonToken } from "./colon-token";
import type { CommaToken } from "./comma-token";
import type { LeftCurlyBracketToken } from "./left-curly-bracket-token";
import type { LeftParenToken } from "./left-paren-token";
import type { LeftSquareBracketToken } from "./left-square-bracket-token";
import type { RightCurlyBracketToken } from "./right-curly-bracket-token";
import type { RightParenToken } from "./right-paren-token";
import type { RightSquareBracketToken } from "./right-square-bracket-token";
import type { SemicolonToken } from "./semicolon-token";
import type { WhitespaceToken } from "./whitespace-token";

/**
 * The {@link MarkerToken} type represents the union of CSS Syntax Module Level
 * 3 tokens that carry no payload value beyond their discriminant.
 *
 * @public
 */
export type MarkerToken =
  | BadStringToken
  | BadUrlToken
  | CdcToken
  | CdoToken
  | ColonToken
  | CommaToken
  | LeftCurlyBracketToken
  | LeftParenToken
  | LeftSquareBracketToken
  | RightCurlyBracketToken
  | RightParenToken
  | RightSquareBracketToken
  | SemicolonToken
  | WhitespaceToken;
