import type { BadUrlTokenKind } from "../token-kind/bad-url-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link BadUrlToken} type represents a CSS `<bad-url-token>`.
 *
 * @public
 */
export type BadUrlToken = GenericToken<BadUrlTokenKind>;
