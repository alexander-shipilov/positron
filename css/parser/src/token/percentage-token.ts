import type { TokenKindPercentage } from "../token-kind/token-kind-percentage";

import type { NumericalToken } from "./numerical-token";

/**
 * The {@link PercentageToken} type represents a CSS `<percentage-token>`.
 *
 * @public
 */
export type PercentageToken = NumericalToken<TokenKindPercentage>;
