import type { RightParenTokenKind } from "../token-kind/right-paren-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link RightParenToken} type represents a CSS `<)-token>`.
 *
 * @public
 */
export type RightParenToken = GenericToken<RightParenTokenKind>;
