import type { CategoryKind } from "./category-kind";

/**
 * The {@link GenericCategory} interface represents the base structural
 * descriptor for entity categories discriminated by {@link CategoryKind}.
 *
 * @typeParam TKind - The specific {@link CategoryKind} discriminator.
 *
 * @public
 */
export interface GenericCategory<TKind extends CategoryKind = CategoryKind> {
  /**
   * The {@link GenericCategory.kind} property identifies the structural
   * category of the entity.
   */
  kind: TKind;
}
