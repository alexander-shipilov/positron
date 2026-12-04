import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { AccessQuantify } from "../../quantify/access-quantify";
import type { GenericEntity } from "../generic-entity";
import type { Member } from "../member/member";
import type { Package } from "../package/package";

import type { VariableKind } from "./variable-kind";

/**
 * The {@link Variable} interface represents a package-level constant or
 * variable declaration.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the variable.
 *
 * @typeParam TQuantify - The {@link AccessQuantify} mutability literal.
 *
 * @public
 */
export interface Variable<
  TKey extends IdentityKey = IdentityKey,
  TQuantify extends AccessQuantify = AccessQuantify,
>
  extends
    GenericEntity<VariableKind, TKey, Reference>, //
    Member<Package, TQuantify> {}
