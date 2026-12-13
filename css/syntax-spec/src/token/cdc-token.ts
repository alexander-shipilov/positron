import type { CdcTokenKind } from "../token-kind/cdc-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link CdcToken} type represents a CSS `<CDC-token>` (`-->`).
 *
 * @public
 */
export type CdcToken = GenericToken<CdcTokenKind>;
