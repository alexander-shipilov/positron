import type { TokenKindLeftCurlyBracket } from "../token-kind/token-kind-left-curly-bracket";

import type { GenericToken } from "./generic-token";

/**
 * The {@link LeftCurlyBracketToken} type represents a CSS `<{-token>`.
 *
 * @public
 */
export type LeftCurlyBracketToken = GenericToken<TokenKindLeftCurlyBracket>;
