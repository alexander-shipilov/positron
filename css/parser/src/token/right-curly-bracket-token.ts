import type { TokenKindRightCurlyBracket } from "../token-kind/token-kind-right-curly-bracket";

import type { GenericToken } from "./generic-token";

/**
 * The {@link RightCurlyBracketToken} type represents a CSS `<}-token>`.
 *
 * @public
 */
export type RightCurlyBracketToken = GenericToken<TokenKindRightCurlyBracket>;
