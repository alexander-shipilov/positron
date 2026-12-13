import type { LeftParenTokenKind } from "../token-kind/left-paren-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link LeftParenToken} type represents a CSS `<(-token>`.
 *
 * @public
 */
export type LeftParenToken = GenericToken<LeftParenTokenKind>;
