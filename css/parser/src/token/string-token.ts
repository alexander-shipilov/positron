import type { TokenKindString } from "../token-kind/token-kind-string";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link StringToken} type represents a CSS `<string-token>`.
 *
 * @public
 */
export type StringToken = CodePointsToken<TokenKindString>;
