import type { Nullish } from "@positron/utils";

/**
 * The {@link UnitMatcher} interface represents a case-insensitive matcher and
 * resolver for a set of CSS unit identifiers.
 *
 * @typeParam TUnit - The union of CSS unit identifiers.
 *
 * @public
 */
export interface UnitMatcher<
  TUnit extends Lowercase<string>,
> extends Iterable<TUnit> {
  /**
   * The {@link UnitMatcher.isUnit} method determines whether the passed
   * `unitLike` string matches any unit in this matcher regardless of case.
   *
   * @param unitLike - The candidate unit identifier string.
   *
   * @returns `true` if `unitLike` matches a supported unit; otherwise, `false`.
   */
  isUnit(unitLike: string): boolean;

  /**
   * The {@link UnitMatcher.toUnit} method resolves a unit-like string to its
   * normalized lowercase unit identifier.
   *
   * @param unitLike - The candidate unit identifier string.
   *
   * @returns The normalized unit identifier, or `null` if `unitLike` is not
   * recognized.
   */
  toUnit(unitLike: string): Nullish<TUnit>;
}
