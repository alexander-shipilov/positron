import type { TokenKindLeftSquareBracket } from "../token-kind/token-kind-left-square-bracket";

import type { GenericToken } from "./generic-token";

/**
 * The {@link LeftSquareBracketToken} type represents a CSS `<[-token>`.
 *
 * @public
 */
export type LeftSquareBracketToken = GenericToken<TokenKindLeftSquareBracket>;
