import type { Entity, Key } from "@positron/spec-model";
import type { Nullable } from "@positron/utils";
import { isIdentifierString } from "@positron/identifier";
import { ENTITY_KIND, QUANTIFY } from "@positron/spec-model";
import { debug, isNumber, isString, isSymbol } from "@positron/utils";

/**
 * The {@link BaseFormatter} class provides shared key and quantifier formatting
 * primitives for specification entity formatters.
 *
 * @public
 */
export class BaseFormatter {
  /**
   * The {@link BaseFormatter.applyQuantifier} method applies `...` or `?` to
   * `key` according to `quantify`.
   */
  protected applyQuantifier(key: string, quantify: Entity["quantify"]): string {
    switch (quantify) {
      case QUANTIFY.ZeroMore:
        return `...${key}`;

      case QUANTIFY.ZeroOne:
        return `${key}?`;

      default:
        return key;
    }
  }

  /**
   * The {@link BaseFormatter.formatKey} method formats the raw key of `entity`
   * without quantifier markers or indexer brackets.
   */
  protected formatKey(entity: Entity): string {
    const { key } = entity;

    if (key == null) {
      return "";
    }

    if (
      entity.kind === ENTITY_KIND.Method ||
      entity.kind === ENTITY_KIND.Property
    ) {
      return this.formatPropertyKey(key);
    }

    return String(key);
  }

  /**
   * The {@link BaseFormatter.formatPropertyKey} method formats a property or
   * method key, wrapping symbols, numbers, and non-identifier strings in
   * square brackets.
   */
  protected formatPropertyKey(key: Nullable<Key>): string {
    if (key == null) {
      return "";
    }

    if (isSymbol(key)) {
      return `[${this.formatSymbol(key)}]`;
    }

    if (isNumber(key)) {
      return `[${debug(key)}]`;
    }

    if (isString(key)) {
      return isIdentifierString(key) ? key : `[${debug(key)}]`;
    }

    return String(key);
  }

  /**
   * The {@link BaseFormatter.formatQuantifiedKey} method formats the key of
   * `entity` with quantifier markers (`...`, `?`) and indexer brackets.
   */
  protected formatQuantifiedKey(entity: Entity): string {
    const key = this.formatKey(entity);
    const quantified = this.applyQuantifier(key, entity.quantify);

    return entity.kind === ENTITY_KIND.Indexer ? `[${quantified}]` : quantified;
  }

  /**
   * The {@link BaseFormatter.formatSymbol} method formats a symbol value.
   */
  protected formatSymbol(value: symbol): string {
    return JSON.stringify(debug(value)).slice(1, -1);
  }
}
