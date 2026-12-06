import type { TokenKindDimension } from "../token-kind/token-kind-dimension";

import type { DimensionUnit } from "./dimension-unit";
import type { TypedNumericalToken } from "./typed-numerical-token";

/**
 * The {@link DimensionToken} interface represents a CSS `<dimension-token>`
 * with a numeric magnitude, sign, type flag, and unit.
 *
 * @public
 */
export interface DimensionToken //
  extends TypedNumericalToken<TokenKindDimension> {
  /**
   * The {@link DimensionToken.unit} read-only property returns the non-empty
   * sequence of {@link @positron/unicode#CodePoint} values forming the
   * dimension unit.
   */
  readonly unit: DimensionUnit;
}
