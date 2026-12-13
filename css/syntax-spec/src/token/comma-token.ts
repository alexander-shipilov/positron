import type { CommaTokenKind } from "../token-kind/comma-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link CommaToken} type represents a CSS `<comma-token>` (`,`).
 *
 * @public
 */
export type CommaToken = GenericToken<CommaTokenKind>;
