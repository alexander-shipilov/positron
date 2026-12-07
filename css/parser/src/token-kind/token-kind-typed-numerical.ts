import type { TokenKindDimension } from "./token-kind-dimension";
import type { TokenKindNumber } from "./token-kind-number";

/**
 * The {@link TokenKindTypedNumerical} type represents the union of
 * {@link TokenKind} literals for numeric tokens carrying a
 * {@link NumericalType} flag.
 *
 * @public
 */
export type TokenKindTypedNumerical = TokenKindDimension | TokenKindNumber;
