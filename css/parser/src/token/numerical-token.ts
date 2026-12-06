import type { Nullish } from "@positron/utils";

import type { TokenKindNumerical } from "../token-kind/token-kind-numerical";

import type { Numerical } from "./numerical";
import type { NumericalSign } from "./numerical-sign";
import type { ValueToken } from "./value-token";

/**
 * The {@link NumericalToken} interface represents a {@link ValueToken} with a
 * numeric value and an optional explicit {@link NumericalSign}.
 *
 * @typeParam TType - The specific {@link TokenKindNumerical} discriminant of
 * the token.
 *
 * @public
 */
export interface NumericalToken<
  TType extends TokenKindNumerical = TokenKindNumerical,
> extends ValueToken<TType, Numerical> {
  /**
   * The {@link NumericalToken.sign} read-only property returns the explicit
   * {@link NumericalSign} character, or `null` if omitted.
   */
  readonly sign: Nullish<NumericalSign>;
}
