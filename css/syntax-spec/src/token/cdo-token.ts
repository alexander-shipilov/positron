import type { CdoTokenKind } from "../token-kind/cdo-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link CdoToken} type represents a CSS `<CDO-token>` (`<!--`).
 *
 * @public
 */
export type CdoToken = GenericToken<CdoTokenKind>;
