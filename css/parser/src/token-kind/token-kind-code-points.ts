import type { TokenKindAtKeyword } from "./token-kind-at-keyword";
import type { TokenKindFunction } from "./token-kind-function";
import type { TokenKindHash } from "./token-kind-hash";
import type { TokenKindIdent } from "./token-kind-ident";
import type { TokenKindString } from "./token-kind-string";
import type { TokenKindUrl } from "./token-kind-url";

/**
 * The {@link TokenKindCodePoints} type represents the union of
 * {@link TokenKind} literals for tokens carrying a sequence of code points.
 *
 * @public
 */
export type TokenKindCodePoints =
  | TokenKindAtKeyword
  | TokenKindFunction
  | TokenKindHash
  | TokenKindIdent
  | TokenKindString
  | TokenKindUrl;
