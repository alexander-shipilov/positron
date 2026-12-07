import type { TokenKindIdent } from "../token-kind/token-kind-ident";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link IdentToken} type represents a CSS `<ident-token>`.
 *
 * @public
 */
export type IdentToken = CodePointsToken<TokenKindIdent>;
