import type { Typed } from "../../categories/typed/typed";
import type { IdentityKey } from "../../key/identity-key";
import type { QuantifyOne } from "../../quantify/quantify-one";
import type { GenericEntity } from "../generic-entity";
import type { Member } from "../member/member";
import type { Package } from "../package/package";

import type { TypeKind } from "./type-kind";

/**
 * The {@link Type} interface represents a package-level type alias
 * declaration.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the type alias.
 *
 * @typeParam TCategory - The {@link Typed} generic category.
 *
 * @public
 */
export interface Type<
  TKey extends IdentityKey = IdentityKey,
  TCategory extends Typed = Typed,
>
  extends
    GenericEntity<TypeKind, TKey, TCategory>, //
    Member<Package, QuantifyOne> {}
