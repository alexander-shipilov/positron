import type { TokenKindBadString } from "../token-kind/token-kind-bad-string";

import type { GenericToken } from "./generic-token";

/**
 * The {@link BadStringToken} type represents a CSS `<bad-string-token>`.
 *
 * @public
 */
export type BadStringToken = GenericToken<TokenKindBadString>;
