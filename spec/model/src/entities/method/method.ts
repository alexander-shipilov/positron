import type { Callable } from "../../categories/callable/callable";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { MemberParent } from "../member/member-parent";
import type { MemberQuantify } from "../member/member-quantify";

import type { MethodKind } from "./method-kind";

/**
 * The {@link Method} interface represents a method member declared on a
 * {@link MemberParent}.
 *
 * @typeParam TKey - The `PropertyKey` name or symbol of the method.
 *
 * @typeParam TCategory - The {@link Callable} signature category.
 *
 * @typeParam TQuantify - The {@link MemberQuantify} cardinality literal.
 *
 * @public
 */
export interface Method<
  TKey extends PropertyKey = PropertyKey,
  TCategory extends Callable = Callable,
  TQuantify extends MemberQuantify = MemberQuantify,
>
  extends
    Child<MemberParent, TQuantify>,
    GenericEntity<MethodKind, TKey, TCategory> {
  //
}
