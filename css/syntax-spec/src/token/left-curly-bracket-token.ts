import type { LeftCurlyBracketTokenKind } from "../token-kind/left-curly-bracket-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link LeftCurlyBracketToken} type represents a CSS `<{-token>`.
 *
 * @public
 */
export type LeftCurlyBracketToken = GenericToken<LeftCurlyBracketTokenKind>;
