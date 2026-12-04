import type { Typed } from "../../categories/typed/typed";
import type { IdentityKey } from "../../key/identity-key";
import type { QuantifyOne } from "../../quantify/quantify-one";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { GlobalParent } from "../global/global-parent";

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
    Child<GlobalParent, QuantifyOne>,
    GenericEntity<TypeKind, TKey, TCategory> {
  //
}
