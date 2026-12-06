import type { TokenKindTypedNumerical } from "../token-kind/token-kind-typed-numerical";

import type { NumericalToken } from "./numerical-token";
import type { NumericalType } from "./numerical-type";

/**
 * The {@link TypedNumericalToken} interface represents a
 * {@link NumericalToken} carrying a {@link NumericalType} flag (`"integer"`
 * or `"number"`).
 *
 * @typeParam TType - The specific {@link TokenKindTypedNumerical} discriminant
 * of the token.
 *
 * @public
 */
export interface TypedNumericalToken<
  TType extends TokenKindTypedNumerical = TokenKindTypedNumerical,
> extends NumericalToken<TType> {
  /**
   * The {@link TypedNumericalToken.numericalType} read-only property returns
   * the {@link NumericalType} flag of this token.
   */
  readonly numericalType: NumericalType;
}
