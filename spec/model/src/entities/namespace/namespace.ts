import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { GlobalParent } from "../global/global-parent";
import type { GlobalQuantify } from "../global/global-quantify";

import type { NamespaceKind } from "./namespace-kind";

/**
 * The {@link Namespace} interface represents a namespace declaration.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the namespace.
 *
 * @typeParam TCategory - The {@link Reference} signature category.
 *
 * @public
 */
export interface Namespace<TKey extends IdentityKey = IdentityKey>
  extends
    Child<GlobalParent, GlobalQuantify>,
    GenericEntity<NamespaceKind, TKey, Reference> {
  //
}
