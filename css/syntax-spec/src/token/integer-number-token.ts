import type { FalseFlag } from "../flag/false-flag";
import type { IntegerNumberTokenKind } from "../token-kind/integer-number-token-kind";

import type { GenericNumericToken } from "./generic-numeric-token";

/**
 * The {@link IntegerNumberToken} type represents an `"integer"`-flagged CSS
 * `<number-token>`.
 *
 * @public
 */
export type IntegerNumberToken = GenericNumericToken<
  IntegerNumberTokenKind,
  FalseFlag
>;
