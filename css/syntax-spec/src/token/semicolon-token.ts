import type { SemicolonTokenKind } from "../token-kind/semicolon-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link SemicolonToken} type represents a CSS `<semicolon-token>` (`;`).
 *
 * @public
 */
export type SemicolonToken = GenericToken<SemicolonTokenKind>;
