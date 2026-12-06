import type { TokenKindWhitespace } from "../token-kind/token-kind-whitespace";

import type { GenericToken } from "./generic-token";

/**
 * The {@link WhitespaceToken} type represents a CSS `<whitespace-token>`.
 *
 * @public
 */
export type WhitespaceToken = GenericToken<TokenKindWhitespace>;
