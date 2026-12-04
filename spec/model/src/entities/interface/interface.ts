import type { Typed } from "../../categories/typed/typed";
import type { IdentityKey } from "../../key/identity-key";
import type { QuantifyOne } from "../../quantify/quantify-one";
import type { GenericEntity } from "../generic-entity";
import type { Member } from "../member/member";
import type { Package } from "../package/package";

import type { InterfaceKind } from "./interface-kind";

/**
 * The {@link Interface} interface represents a package-level interface
 * declaration.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the interface.
 *
 * @typeParam TCategory - The {@link Typed} generic category.
 *
 * @public
 */
export interface Interface<
  TKey extends IdentityKey = IdentityKey,
  TCategory extends Typed = Typed,
>
  extends
    GenericEntity<InterfaceKind, TKey, TCategory>, //
    Member<Package, QuantifyOne> {}
