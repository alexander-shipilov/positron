import type { TrueFlag } from "../flag/true-flag";
import type { IdHashTokenKind } from "../token-kind/id-hash-token-kind";

import type { GenericHashToken } from "./generic-hash-token";

/**
 * The {@link IdHashToken} type represents an `"id"`-flagged CSS
 * `<hash-token>`.
 *
 * @public
 */
export type IdHashToken = GenericHashToken<IdHashTokenKind, TrueFlag>;
