import type { WhitespaceTokenKind } from "../token-kind/whitespace-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link WhitespaceToken} type represents a CSS `<whitespace-token>`.
 *
 * @public
 */
export type WhitespaceToken = GenericToken<WhitespaceTokenKind>;
