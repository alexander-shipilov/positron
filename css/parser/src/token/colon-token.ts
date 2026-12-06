import type { TokenKindColon } from "../token-kind/token-kind-colon";

import type { GenericToken } from "./generic-token";

/**
 * The {@link ColonToken} type represents a CSS `<colon-token>` (`:`).
 *
 * @public
 */
export type ColonToken = GenericToken<TokenKindColon>;
