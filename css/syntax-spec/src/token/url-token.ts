import type { UrlTokenKind } from "../token-kind/url-token-kind";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link UrlToken} type represents a CSS `<url-token>`.
 *
 * @public
 */
export type UrlToken = CodePointsToken<UrlTokenKind>;
