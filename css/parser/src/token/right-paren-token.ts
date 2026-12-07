import type { TokenKindRightParen } from "../token-kind/token-kind-right-paren";

import type { GenericToken } from "./generic-token";

/**
 * The {@link RightParenToken} type represents a CSS `<)-token>`.
 *
 * @public
 */
export type RightParenToken = GenericToken<TokenKindRightParen>;
