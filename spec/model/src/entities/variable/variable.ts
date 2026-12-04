import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { GlobalParent } from "../global/global-parent";
import type { GlobalQuantify } from "../global/global-quantify";

import type { VariableKind } from "./variable-kind";

/**
 * The {@link Variable} interface represents a package-level or namespace
 * variable declaration.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the variable.
 *
 * @public
 */
export interface Variable<TKey extends IdentityKey = IdentityKey>
  extends
    Child<GlobalParent, GlobalQuantify>,
    GenericEntity<VariableKind, TKey, Reference> {
  //
}
