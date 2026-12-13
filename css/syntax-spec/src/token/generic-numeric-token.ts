import type { Flag } from "../flag/flag";
import type { GenericNumericTokenKind } from "../token-kind/generic-numeric-token-kind";

import type { NumericalToken } from "./numerical-token";

/**
 * The {@link GenericNumericToken} interface represents a numeric CSS token
 * carrying numeric code points, an optional sign, and a float flag.
 *
 * @typeParam TKind - The specific {@link GenericNumericTokenKind} discriminant.
 *
 * @typeParam TFloat - The {@link Flag} indicating whether the token has a
 * fractional or exponent part.
 *
 * @public
 */
export interface GenericNumericToken<
  TKind extends GenericNumericTokenKind = GenericNumericTokenKind,
  TFloat extends Flag = Flag,
> extends NumericalToken<TKind> {
  /**
   * The {@link GenericNumericToken.float} read-only property returns
   * {@link TrueFlag} if the numeric token is a floating-point number, or
   * {@link FalseFlag} if it is an integer.
   */
  readonly float: TFloat;
}
