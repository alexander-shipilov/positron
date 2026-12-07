import type { TokenKindComma } from "../token-kind/token-kind-comma";

import type { GenericToken } from "./generic-token";

/**
 * The {@link CommaToken} type represents a CSS `<comma-token>` (`,`).
 *
 * @public
 */
export type CommaToken = GenericToken<TokenKindComma>;
