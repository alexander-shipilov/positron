import type { TrueFlag } from "../flag/true-flag";
import type { FloatNumberTokenKind } from "../token-kind/float-number-token-kind";

import type { GenericNumericToken } from "./generic-numeric-token";

/**
 * The {@link FloatNumberToken} type represents a floating-point CSS
 * `<number-token>`.
 *
 * @public
 */
export type FloatNumberToken = GenericNumericToken<
  FloatNumberTokenKind,
  TrueFlag
>;
