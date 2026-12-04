import type { Entity } from "@positron/spec-model";
import type { Nullish } from "@positron/utils";
import { CATEGORY_KIND, ENTITY_KIND } from "@positron/spec-model";

import { RefFormatter } from "./ref-formatter";

/**
 * The {@link QualifiedRefFormatter} class converts specification entities into
 * qualified reference strings combining TSDoc-style hierarchy paths with
 * callable and constructor markers.
 *
 * @public
 */
export class QualifiedRefFormatter extends RefFormatter {
  /**
   * {@inheritDoc RefFormatter.format}
   */
  public override format(entity: Entity): string {
    if (entity.kind !== ENTITY_KIND.Package) {
      const chain = this.collectChain(entity);
      const body = chain.reduceRight(
        (acc, item) => this.appendSegment(acc, item),
        "",
      );
      const prefix = entity.kind === ENTITY_KIND.New ? "new " : "";

      return `${prefix}${body}`;
    }

    return super.format(entity);
  }

  /**
   * The {@link QualifiedRefFormatter.appendSegment} method joins the next
   * entity segment to the accumulated reference path.
   */
  protected appendSegment(acc: string, entity: Entity): string {
    const key =
      entity.kind === ENTITY_KIND.Indexer
        ? this.formatQuantifiedKey(entity)
        : this.formatKey(entity);
    const segment =
      key + (entity.category.kind === CATEGORY_KIND.Callable ? "()" : "");

    if (acc === "" || acc.startsWith("(") || acc.startsWith("[")) {
      return segment + acc;
    }

    return segment + (entity.kind === ENTITY_KIND.Package ? "#" : ".") + acc;
  }

  /**
   * The {@link QualifiedRefFormatter.collectChain} method builds an ordered
   * list of ancestors from the root package down to `entity`.
   */
  protected collectChain(entity: Entity): readonly Entity[] {
    const chain: Entity[] = [];
    let current: Nullish<Entity> = entity;

    while (current != null) {
      chain.unshift(current);
      current = current.parent;
    }

    return chain;
  }
}
