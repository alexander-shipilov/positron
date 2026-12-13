import type { FalseFlag } from "../flag/false-flag";
import type { UnrestrictedHashTokenKind } from "../token-kind/unrestricted-hash-token-kind";

import type { GenericHashToken } from "./generic-hash-token";

/**
 * The {@link UnrestrictedHashToken} type represents an unrestricted CSS
 * `<hash-token>`.
 *
 * @public
 */
export type UnrestrictedHashToken = GenericHashToken<
  UnrestrictedHashTokenKind,
  FalseFlag
>;
