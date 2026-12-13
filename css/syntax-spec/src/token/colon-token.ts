import type { ColonTokenKind } from "../token-kind/colon-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link ColonToken} type represents a CSS `<colon-token>` (`:`).
 *
 * @public
 */
export type ColonToken = GenericToken<ColonTokenKind>;
