import type { RightCurlyBracketTokenKind } from "../token-kind/right-curly-bracket-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link RightCurlyBracketToken} type represents a CSS `<}-token>`.
 *
 * @public
 */
export type RightCurlyBracketToken = GenericToken<RightCurlyBracketTokenKind>;
