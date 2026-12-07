import type { GenericCategory } from "../categories/generic-category";
import type { Key } from "../key/key";

import type { EntityKind } from "./entity-kind";

/**
 * The {@link GenericEntity} interface represents the base structural node for
 * all specification entities discriminated by {@link EntityKind}.
 *
 * @typeParam TKind - The specific {@link EntityKind} discriminator.
 *
 * @typeParam TKey - The key type identifying the entity.
 *
 * @typeParam TCategory - The structural {@link GenericCategory} descriptor.
 *
 * @public
 */
export interface GenericEntity<
  TKind extends EntityKind = EntityKind,
  TKey extends Key = Key,
  TCategory extends GenericCategory = GenericCategory,
> {
  /**
   * The {@link GenericEntity.category} property holds the structural
   * category descriptor of the entity.
   */
  category: TCategory;

  /**
   * The {@link GenericEntity.key} property holds the identifier, property
   * key, or `null` for anonymous signatures.
   */
  key: TKey;

  /**
   * The {@link GenericEntity.kind} property identifies the entity kind.
   */
  kind: TKind;
}
