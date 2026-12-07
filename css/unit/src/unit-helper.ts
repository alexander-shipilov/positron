import type { Nullish } from "@positron/utils";

import type { CanonicalUnit } from "./canonical/canonical-unit";
import type { CompatibleUnit } from "./compatible/compatible-unit";
import type { Dimension } from "./dimension";
import type { UnitMatcher } from "./unit-matcher";

/**
 * The {@link UnitHelper} interface defines helper methods for classifying,
 * comparing, and converting CSS unit identifiers and dimensions.
 *
 * @typeParam TUnit - The union of CSS unit identifiers.
 *
 * @typeParam TType - The union of CSS unit category names.
 *
 * @public
 */
export interface UnitHelper<
  TUnit extends Lowercase<string>,
  TType extends Lowercase<string>,
> extends UnitMatcher<TUnit> {
  /**
   * The {@link UnitHelper.areCompatibleUnits} method checks whether two units
   * are identical or share the same canonical unit.
   *
   * @param unitLike1 - The first unit-like string (e.g. "px" or "Deg").
   *
   * @param unitLike2 - The second unit-like string (e.g. "px" or "Deg").
   *
   * @returns `true` if `unitLike1` and `unitLike2` can be converted to each
   * other; otherwise, `false`.
   */
  areCompatibleUnits(unitLike1: string, unitLike2: string): boolean;

  /**
   * The {@link UnitHelper.compare} function compares two {@link Dimension}
   * values by converting compatible units to their canonical unit.
   *
   * @param dimension1 - The first dimension to compare.
   *
   * @param dimension2 - The second dimension to compare.
   *
   * @returns A number that is:
   *
   * - `-1` if `dimension1` is less than `dimension2`;
   *
   * - `0` if `dimension1` and `dimension2` are equal;
   *
   * - `1` if `dimension1` is greater than `dimension2`;
   *
   * - `NaN` if the units of measurement are incompatible or unsupported.
   */
  compare(dimension1: Dimension<string>, dimension2: Dimension<string>): number;

  /**
   * The {@link UnitHelper.getCanonicalUnit} function returns the canonical
   * unit of measurement associated with the provided `unitLike` argument (if
   * it is compatible), or `null` if `unitLike` is not a unit of measurement or
   * is incompatible.
   *
   * @param unitLike - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns The corresponding {@link CanonicalUnit}, or `null` if `unitLike`
   * cannot be resolved to a compatible unit.
   */
  getCanonicalUnit(unitLike: string): Nullish<CanonicalUnit>;

  /**
   * The {@link UnitHelper.getUnitType} function returns the unit category
   * ({@link UnitType}) associated with the provided `unitLike` argument, or
   * `null` if `unitLike` is not a recognized unit identifier.
   *
   * @param unitLike - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns The corresponding {@link UnitType}, or `null` if `unitLike` is
   * not recognized.
   */
  getUnitType(unitLike: string): Nullish<TType>;

  /**
   * The {@link UnitHelper.isAngleUnit} function determines whether the
   * passed `maybeUnit` can be interpreted as `<angle>` unit
   * ({@link AngleUnit}).
   *
   * @param maybeUnit - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns `true` if the passed `maybeUnit` can be interpreted as
   * `<angle>` unit ({@link AngleUnit}); `false` otherwise.
   */
  isAngleUnit(maybeUnit: string): boolean;

  /**
   * The {@link UnitHelper.isCanonicalUnit} function determines whether the
   * passed `maybeUnit` can be interpreted as canonical unit
   * ({@link CanonicalUnit}).
   *
   * @param maybeUnit - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns `true` if the passed `maybeUnit` can be interpreted as
   * canonical unit ({@link CanonicalUnit}); `false` otherwise.
   */
  isCanonicalUnit(maybeUnit: string): boolean;

  /**
   * The {@link UnitHelper.isCompatibleUnit} function determines whether the
   * passed `maybeUnit` can be interpreted as compatible unit
   * ({@link CompatibleUnit}).
   *
   * @param maybeUnit - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns `true` if the passed `maybeUnit` can be interpreted as
   * compatible unit ({@link CompatibleUnit}); `false` otherwise.
   */
  isCompatibleUnit(maybeUnit: string): boolean;

  /**
   * The {@link UnitHelper.isFlexUnit} function determines whether the
   * passed `maybeUnit` can be interpreted as `<flex>` unit ({@link FlexUnit}).
   *
   * @param maybeUnit - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns `true` if the passed `maybeUnit` can be interpreted as
   * `<flex>` unit ({@link FlexUnit}); `false` otherwise.
   */
  isFlexUnit(maybeUnit: string): boolean;

  /**
   * The {@link UnitHelper.isFrequencyUnit} function determines whether the
   * passed `maybeUnit` can be interpreted as `<frequency>`
   * unit ({@link FrequencyUnit}).
   *
   * @param maybeUnit - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns `true` if the passed `maybeUnit` can be interpreted as
   * `<frequency>` unit ({@link FrequencyUnit}); `false` otherwise.
   */
  isFrequencyUnit(maybeUnit: string): boolean;

  /**
   * The {@link UnitHelper.isLengthUnit} function determines whether the passed
   * `maybeUnit` can be interpreted as `<length>` unit ({@link LengthUnit}).
   *
   * @param maybeUnit - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns `true` if the passed `maybeUnit` can be interpreted as
   * `<length>` unit ({@link LengthUnit}); `false` otherwise.
   */
  isLengthUnit(maybeUnit: string): boolean;

  /**
   * The {@link UnitHelper.isResolutionUnit} function determines whether the
   * passed `maybeUnit` can be interpreted as `<resolution>`
   * unit ({@link ResolutionUnit}).
   *
   * @param maybeUnit - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns `true` if the passed `maybeUnit` can be interpreted as
   * `<resolution>` unit ({@link ResolutionUnit}); `false` otherwise.
   */
  isResolutionUnit(maybeUnit: string): boolean;

  /**
   * The {@link UnitHelper.isTimeUnit} function determines whether the
   * passed `maybeUnit` can be interpreted as `<time>` unit ({@link TimeUnit}).
   *
   * @param maybeUnit - The unit-like string (e.g. "px" or "Deg") to resolve.
   *
   * @returns `true` if the passed `maybeUnit` can be interpreted as
   * `<time>` unit ({@link TimeUnit}); `false` otherwise.
   */
  isTimeUnit(maybeUnit: string): boolean;

  /**
   * The {@link UnitHelper.toCanonical} function converts the provided
   * dimension into the canonical unit of measurement.
   *
   * @param value - The dimension numeric value.
   *
   * @param unitLike - The dimension unit identifier.
   *
   * @returns The dimension converted into its canonical unit of measurement.
   *
   * @throws `TypeError` If the passed `unitLike` cannot be interpreted as
   * compatible unit ({@link CompatibleUnit}).
   */
  toCanonical(value: number, unitLike: string): Dimension<CanonicalUnit>;

  /**
   * The {@link UnitHelper.toCompatible} function converts a value expressed in
   * a canonical unit into the specified {@link CompatibleUnit}.
   *
   * @param value - The numeric value in canonical units.
   *
   * @param unitLike - The target compatible unit identifier.
   *
   * @returns The dimension converted into the target compatible unit.
   *
   * @throws `TypeError` If the passed `unitLike` cannot be interpreted as
   * compatible unit ({@link CompatibleUnit}).
   */
  toCompatible(value: number, unitLike: string): Dimension<CompatibleUnit>;
}
