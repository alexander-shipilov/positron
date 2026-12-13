import type { TrueFlag } from "../flag/true-flag";
import type { FloatDimensionTokenKind } from "../token-kind/float-dimension-token-kind";

import type { GenericNumericToken } from "./generic-numeric-token";

/**
 * The {@link FloatDimensionToken} type represents a floating-point CSS
 * `<dimension-token>`.
 *
 * @public
 */
export type FloatDimensionToken = GenericNumericToken<
  FloatDimensionTokenKind,
  TrueFlag
>;
