import type { TokenKindBadUrl } from "../token-kind/token-kind-bad-url";

import type { GenericToken } from "./generic-token";

/**
 * The {@link BadUrlToken} type represents a CSS `<bad-url-token>`.
 *
 * @public
 */
export type BadUrlToken = GenericToken<TokenKindBadUrl>;
