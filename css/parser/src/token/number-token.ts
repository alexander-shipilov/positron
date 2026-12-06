import type { TokenKindNumber } from "../token-kind/token-kind-number";

import type { TypedNumericalToken } from "./typed-numerical-token";

/**
 * The {@link NumberToken} type represents a CSS `<number-token>`.
 *
 * @public
 */
export type NumberToken = TypedNumericalToken<TokenKindNumber>;
