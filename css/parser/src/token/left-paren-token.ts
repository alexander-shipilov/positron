import type { TokenKindLeftParen } from "../token-kind/token-kind-left-paren";

import type { GenericToken } from "./generic-token";

/**
 * The {@link LeftParenToken} type represents a CSS `<(-token>`.
 *
 * @public
 */
export type LeftParenToken = GenericToken<TokenKindLeftParen>;
