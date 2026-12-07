import type { TokenKindCdc } from "../token-kind/token-kind-cdc";

import type { GenericToken } from "./generic-token";

/**
 * The {@link CdcToken} type represents a CSS `<CDC-token>` (`-->`).
 *
 * @public
 */
export type CdcToken = GenericToken<TokenKindCdc>;
