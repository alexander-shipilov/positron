import type {
  Call,
  Entity,
  Func,
  Interface,
  Method,
  New,
  Param,
  Type,
  TypeParam,
} from "@positron/spec-model";
import { ENTITY_KIND } from "@positron/spec-model";

import { BaseFormatter } from "./base-formatter";

/**
 * The {@link Formatter} class converts specification entities into
 * human-readable signature strings prefixed with their entity kind.
 *
 * @public
 */
export class Formatter extends BaseFormatter {
  /**
   * The {@link Formatter.format} method formats the provided specification
   * `entity` into a kind-prefixed signature string.
   *
   * @param entity - Specification entity to format.
   *
   * @returns Formatted signature string.
   */
  public format(entity: Entity): string {
    const prefix = this.formatKindPrefix(entity);
    const body = this.formatEntityBody(entity);

    return `${prefix} ${body}`;
  }

  /**
   * The {@link Formatter.formatCallable} method formats a function-like
   * signature body.
   */
  protected formatCallable(entity: Call | Func | Method | New): string {
    const key = this.formatQuantifiedKey(entity);
    const typeParams = this.formatTypeParams(entity.category.typeParams);
    const params = this.formatParams(entity.category.params);

    return `${typeParams}${key}(${params})`;
  }

  /**
   * The {@link Formatter.formatEntityBody} method dispatches `entity` to its
   * corresponding signature body formatter.
   */
  protected formatEntityBody(entity: Entity): string {
    switch (entity.kind) {
      case ENTITY_KIND.Call:
      case ENTITY_KIND.Function:
      case ENTITY_KIND.Method:
      case ENTITY_KIND.New:
        return this.formatCallable(entity);

      case ENTITY_KIND.Interface:
      case ENTITY_KIND.Type:
        return this.formatTyped(entity);

      default:
        return this.formatQuantifiedKey(entity);
    }
  }

  /**
   * The {@link Formatter.formatKindPrefix} method returns the leading kind
   * label for `entity`.
   */
  protected formatKindPrefix(entity: Entity): string {
    switch (entity.kind) {
      case ENTITY_KIND.Call:
      case ENTITY_KIND.Indexer:
      case ENTITY_KIND.Method:
      case ENTITY_KIND.Property:
        return ":";

      case ENTITY_KIND.New:
        return ": new";

      case ENTITY_KIND.TypeParam:
        return "type param";

      default:
        return entity.kind;
    }
  }

  /**
   * The {@link Formatter.formatParams} method formats a parameter list.
   */
  protected formatParams(params: readonly (Param | TypeParam)[]): string {
    return params.map((param) => this.formatQuantifiedKey(param)).join(", ");
  }

  /**
   * The {@link Formatter.formatTyped} method formats an interface or type
   * alias signature body.
   */
  protected formatTyped(entity: Interface | Type): string {
    const key = this.formatQuantifiedKey(entity);
    const typeParams = this.formatTypeParams(entity.category.typeParams);

    return `${key}${typeParams}`;
  }

  /**
   * The {@link Formatter.formatTypeParams} method formats a type parameter
   * list.
   */
  protected formatTypeParams(typeParams: readonly TypeParam[]): string {
    return typeParams.length > 0 ? `<${this.formatParams(typeParams)}>` : "";
  }
}
