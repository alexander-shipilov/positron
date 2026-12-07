import type { TokenKindAtKeyword } from "../token-kind/token-kind-at-keyword";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link AtKeywordToken} type represents a CSS `<at-keyword-token>`.
 *
 * @public
 */
export type AtKeywordToken = CodePointsToken<TokenKindAtKeyword>;
