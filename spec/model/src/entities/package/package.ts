import type { Reference } from "../../categories/reference/reference";
import type { QuantifyOne } from "../../quantify/quantify-one";
import type { GenericEntity } from "../generic-entity";
import type { Member } from "../member/member";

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
    GenericEntity<PackageKind, TKey, Reference>, //
    Member<null, QuantifyOne> {}
