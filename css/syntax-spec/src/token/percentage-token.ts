import type { PercentageTokenKind } from "../token-kind/percentage-token-kind";

import type { NumericalToken } from "./numerical-token";

/**
 * The {@link PercentageToken} type represents a CSS `<percentage-token>`.
 *
 * @public
 */
export type PercentageToken = NumericalToken<PercentageTokenKind>;
