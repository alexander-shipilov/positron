import type { Reference } from "../../categories/reference/reference";
import type { GenericEntity } from "../generic-entity";
import type { Interface } from "../interface/interface";
import type { Member } from "../member/member";

import type { PropertyKind } from "./property-kind";
import type { PropertyQuantify } from "./property-quantify";

/**
 * The {@link Property} interface represents a property member declared on an
 * {@link Interface}.
 *
 * @typeParam TKey - The `PropertyKey` name or symbol of the property.
 *
 * @typeParam TQuantify - The {@link PropertyQuantify} mutability literal.
 *
 * @public
 */
export interface Property<
  TKey extends PropertyKey = PropertyKey,
  TQuantify extends PropertyQuantify = PropertyQuantify,
>
  extends
    GenericEntity<PropertyKind, TKey, Reference>, //
    Member<Interface, TQuantify> {}
