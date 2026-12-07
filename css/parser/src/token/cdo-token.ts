import type { TokenKindCdo } from "../token-kind/token-kind-cdo";

import type { GenericToken } from "./generic-token";

/**
 * The {@link CdoToken} type represents a CSS `<CDO-token>` (`<!--`).
 *
 * @public
 */
export type CdoToken = GenericToken<TokenKindCdo>;
