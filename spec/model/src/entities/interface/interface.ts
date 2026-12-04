import type { Typed } from "../../categories/typed/typed";
import type { IdentityKey } from "../../key/identity-key";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { GlobalParent } from "../global/global-parent";
import type { GlobalQuantify } from "../global/global-quantify";

import type { InterfaceKind } from "./interface-kind";

/**
 * The {@link Interface} interface represents a package-level or namespace
 * interface declaration.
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
    Child<GlobalParent, GlobalQuantify>,
    GenericEntity<InterfaceKind, TKey, TCategory> {
  //
}
