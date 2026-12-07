import type { Quantify } from "../../quantify/quantify";
import type { EntityParent } from "../entity-parent";

/**
 * The {@link Child} interface describes an entity's parent relationship and
 * cardinality or mutability quantifier.
 *
 * @typeParam TParent - The parent {@link EntityParent} type.
 *
 * @typeParam TQuantify - The {@link Quantify} literal type of the member.
 *
 * @public
 */
export interface Child<
  TParent extends EntityParent,
  TQuantify extends Quantify,
> {
  /**
   * The {@link Child.parent} property references the enclosing entity,
   * or `null` if the entity has no parent (package, param).
   */
  parent: TParent;

  /**
   * The {@link Child.quantify} property specifies the cardinality or
   * mutability quantifier of the member.
   */
  quantify: TQuantify;
}
