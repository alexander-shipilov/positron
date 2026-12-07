import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { GlobalParent } from "../global/global-parent";
import type { GlobalQuantify } from "../global/global-quantify";

import type { ConstantKind } from "./constant-kind";

/**
 * The {@link Constant} interface represents a package-level or namespace
 * constant declaration.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the constant.
 *
 * @public
 */
export interface Constant<TKey extends IdentityKey = IdentityKey>
  extends
    Child<GlobalParent, GlobalQuantify>,
    GenericEntity<ConstantKind, TKey, Reference> {
  //
}
