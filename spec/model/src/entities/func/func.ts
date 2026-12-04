import type { Callable } from "../../categories/callable/callable";
import type { IdentityKey } from "../../key/identity-key";
import type { QuantifyOne } from "../../quantify/quantify-one";
import type { GenericEntity } from "../generic-entity";
import type { Member } from "../member/member";
import type { Package } from "../package/package";

import type { FuncKind } from "./func-kind";

/**
 * The {@link Func} interface represents a package-level function declaration.
 *
 * @typeParam TKey - The {@link IdentityKey} name of the function.
 *
 * @typeParam TCategory - The {@link Callable} signature category.
 *
 * @public
 */
export interface Func<
  TKey extends IdentityKey = IdentityKey,
  TCategory extends Callable = Callable,
>
  extends
    GenericEntity<FuncKind, TKey, TCategory>, //
    Member<Package, QuantifyOne> {}
