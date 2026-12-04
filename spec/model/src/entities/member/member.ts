import type { Nullish } from "@positron/utils";

import type { Quantify } from "../../quantify/quantify";
import type { GenericEntity } from "../generic-entity";

/**
 * The {@link Member} interface describes an entity's parent relationship and
 * cardinality or mutability quantifier.
 *
 * @typeParam TParent - The parent {@link GenericEntity} type, or `null` for
 * root and standalone entities.
 *
 * @typeParam TQuantify - The {@link Quantify} literal type of the member.
 *
 * @public
 */
export interface Member<
  TParent extends Nullish<GenericEntity>,
  TQuantify extends Quantify,
> {
  /**
   * The {@link Member.parent} property references the enclosing entity, or
   * `null` if the entity has no parent.
   */
  parent: TParent;

  /**
   * The {@link Member.quantify} property specifies the cardinality or
   * mutability quantifier of the member.
   */
  quantify: TQuantify;
}
