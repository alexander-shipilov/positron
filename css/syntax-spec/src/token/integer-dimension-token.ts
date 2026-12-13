import type { FalseFlag } from "../flag/false-flag";
import type { IntegerDimensionTokenKind } from "../token-kind/integer-dimension-token-kind";

import type { GenericNumericToken } from "./generic-numeric-token";

/**
 * The {@link IntegerDimensionToken} type represents an `"integer"`-flagged
 * CSS `<dimension-token>`.
 *
 * @public
 */
export type IntegerDimensionToken = GenericNumericToken<
  IntegerDimensionTokenKind,
  FalseFlag
>;
