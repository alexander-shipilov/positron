import type { TokenKindUrl } from "../token-kind/token-kind-url";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link UrlToken} type represents a CSS `<url-token>`.
 *
 * @public
 */
export type UrlToken = CodePointsToken<TokenKindUrl>;
