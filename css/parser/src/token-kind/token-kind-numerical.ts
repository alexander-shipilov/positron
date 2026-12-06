import type { TokenKindDimension } from "./token-kind-dimension";
import type { TokenKindNumber } from "./token-kind-number";
import type { TokenKindPercentage } from "./token-kind-percentage";

/**
 * The {@link TokenKindNumerical} type represents the union of
 * {@link TokenKind} literals for numeric tokens.
 *
 * @public
 */
export type TokenKindNumerical =
  TokenKindDimension | TokenKindNumber | TokenKindPercentage;
