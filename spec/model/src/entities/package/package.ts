import type { Reference } from "../../categories/reference/reference";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { GlobalQuantify } from "../global/global-quantify";

import type { PackageKey } from "./package-key";
import type { PackageKind } from "./package-kind";

/**
 * The {@link Package} interface represents a root package entity in a
 * specification model.
 *
 * @typeParam TKey - The {@link PackageKey} name of the package.
 *
 * @public
 */
export interface Package<TKey extends PackageKey = PackageKey>
  extends
    Child<null, GlobalQuantify>,
    GenericEntity<PackageKind, TKey, Reference> {
  //
}
