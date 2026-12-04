import type { Reference } from "../../categories/reference/reference";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { MemberParent } from "../member/member-parent";
import type { MemberQuantify } from "../member/member-quantify";

import type { PropertyKind } from "./property-kind";

/**
 * The {@link Property} interface represents a property member declared on a
 * {@link MemberParent}.
 *
 * @typeParam TKey - The `PropertyKey` name or symbol of the property.
 *
 * @typeParam TQuantify - The {@link MemberQuantify} mutability literal.
 *
 * @public
 */
export interface Property<
  TKey extends PropertyKey = PropertyKey,
  TQuantify extends MemberQuantify = MemberQuantify,
>
  extends
    Child<MemberParent, TQuantify>,
    GenericEntity<PropertyKind, TKey, Reference> {
  //
}
