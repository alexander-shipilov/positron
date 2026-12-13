import type { BadStringTokenKind } from "../token-kind/bad-string-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link BadStringToken} type represents a CSS `<bad-string-token>`.
 *
 * @public
 */
export type BadStringToken = GenericToken<BadStringTokenKind>;
