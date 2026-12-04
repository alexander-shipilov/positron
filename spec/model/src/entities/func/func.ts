import type { Callable } from "../../categories/callable/callable";
import type { IdentityKey } from "../../key/identity-key";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { GlobalParent } from "../global/global-parent";
import type { GlobalQuantify } from "../global/global-quantify";

import type { FuncKind } from "./func-kind";

/**
 * The {@link Func} interface represents a package-level function declaration.
 *
 * @typeParam TCategory - The {@link Callable} signature category.
 *
 * @public
 */
export interface Func<TCategory extends Callable = Callable>
  extends
    Child<GlobalParent, GlobalQuantify>,
    GenericEntity<FuncKind, IdentityKey, TCategory> {
  //
}
