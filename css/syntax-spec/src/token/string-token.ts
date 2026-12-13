import type { StringTokenKind } from "../token-kind/string-token-kind";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link StringToken} type represents a CSS `<string-token>`.
 *
 * @public
 */
export type StringToken = CodePointsToken<StringTokenKind>;
