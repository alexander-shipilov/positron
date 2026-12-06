import type { TokenKindFunction } from "../token-kind/token-kind-function";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link FunctionToken} type represents a CSS `<function-token>`.
 *
 * @public
 */
export type FunctionToken = CodePointsToken<TokenKindFunction>;
