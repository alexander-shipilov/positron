import type { TokenKindRightSquareBracket } from "../token-kind/token-kind-right-square-bracket";

import type { GenericToken } from "./generic-token";

/**
 * The {@link RightSquareBracketToken} type represents a CSS `<]-token>`.
 *
 * @public
 */
export type RightSquareBracketToken = GenericToken<TokenKindRightSquareBracket>;
