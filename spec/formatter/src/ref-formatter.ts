import type { Entity } from "@positron/spec-model";
import { CATEGORY_KIND, ENTITY_KIND } from "@positron/spec-model";

import { BaseFormatter } from "./base-formatter";

/**
 * The {@link RefFormatter} class converts specification entities into short
 * local reference strings with trailing `()` for callable entities.
 *
 * @public
 */
export class RefFormatter extends BaseFormatter {
  /**
   * The {@link RefFormatter.format} method formats the provided specification
   * `entity` into a short local reference string.
   *
   * @param entity - Specification entity to format.
   *
   * @returns Formatted local reference string.
   */
  public format(entity: Entity): string {
    const key =
      entity.kind === ENTITY_KIND.New
        ? "new"
        : entity.kind === ENTITY_KIND.Indexer
          ? this.formatQuantifiedKey(entity)
          : this.formatKey(entity);

    const suffix = entity.category.kind === CATEGORY_KIND.Callable ? "()" : "";

    return `${key}${suffix}`;
  }
}
