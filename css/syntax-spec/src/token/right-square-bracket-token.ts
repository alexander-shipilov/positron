import type { RightSquareBracketTokenKind } from "../token-kind/right-square-bracket-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link RightSquareBracketToken} type represents a CSS `<]-token>`.
 *
 * @public
 */
export type RightSquareBracketToken = GenericToken<RightSquareBracketTokenKind>;
