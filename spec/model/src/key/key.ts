import type { Nullish } from "@positron/utils";

import type { IdentityKey } from "./identity-key";

/**
 * The {@link Key} type represents any entity key: an {@link IdentityKey}, a
 * `PropertyKey`, or `null` for anonymous call and construct signatures.
 *
 * @public
 */
export type Key = Nullish<IdentityKey | PropertyKey>;
