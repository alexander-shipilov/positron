import type { TokenKindSemicolon } from "../token-kind/token-kind-semicolon";

import type { GenericToken } from "./generic-token";

/**
 * The {@link SemicolonToken} type represents a CSS `<semicolon-token>` (`;`).
 *
 * @public
 */
export type SemicolonToken = GenericToken<TokenKindSemicolon>;
