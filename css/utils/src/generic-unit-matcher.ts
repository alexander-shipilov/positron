import type { Nullish } from "@positron/utils";
import { TermSet } from "@positron/term-set";

import type { CssUnitMatcher } from "./@x/css-types";

/**
 * The {@link GenericUnitMatcher} class implements
 * {@link @positron/css-types#UnitMatcher} using a normalized, case-insensitive
 * {@link @positron/term-set#TermSet}.
 *
 * @typeParam TUnit - The union of CSS unit identifiers.
 *
 * @public
 */
export class GenericUnitMatcher<
  TUnit extends Lowercase<string>,
> implements CssUnitMatcher<TUnit> {
  readonly #terms: TermSet<TUnit>;

  /**
   * The {@link GenericUnitMatcher} constructor initializes a new matcher
   * populated with the given `units`.
   *
   * @param units - The iterable collection of supported unit identifiers.
   */
  public constructor(units: Iterable<TUnit>) {
    this.#terms = new TermSet(units);
  }

  /**
   * {@inheritDoc @positron/css-types#UnitMatcher.isUnit}
   */
  public isUnit(unitLike: string): boolean {
    return this.#terms.matches(unitLike);
  }

  /**
   * The `GenericUnitMatcher[Symbol.iterator]` method returns an iterator
   * yielding the supported unit identifiers in alphabetical order.
   *
   * @returns An iterator of unit identifiers.
   */
  public [Symbol.iterator](): Iterator<TUnit> {
    return this.#terms[Symbol.iterator]();
  }

  /**
   * {@inheritDoc @positron/css-types#UnitMatcher.toUnit}
   */
  public toUnit(unitLike: string): Nullish<TUnit> {
    return this.#terms.resolve(unitLike);
  }
}
