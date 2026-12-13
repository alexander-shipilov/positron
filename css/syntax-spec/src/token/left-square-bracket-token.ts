import type { LeftSquareBracketTokenKind } from "../token-kind/left-square-bracket-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link LeftSquareBracketToken} type represents a CSS `<[-token>`.
 *
 * @public
 */
export type LeftSquareBracketToken = GenericToken<LeftSquareBracketTokenKind>;
