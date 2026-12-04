import type { Nullish } from "@positron/utils";

import type { NumPercentHint, NumUnitType } from "./@x/css-numeric-types";

/**
 * The {@link TypeMap} interface represents an internal ordered map of CSS
 * numeric base types to integer exponents with an optional percent hint.
 *
 * @remarks
 * Implements the CSS Typed OM `type` object:
 *
 * {@link https://www.w3.org/TR/css-typed-om-1/#cssnumericvalue-type}
 *
 * @public
 */
export interface TypeMap extends Iterable<[NumUnitType, number]> {
  /**
   * The {@link TypeMap.percentHint} read-only property returns the associated
   * base type hint for percentages, or `null` if none is set.
   */
  readonly percentHint: Nullish<NumPercentHint>;

  /**
   * The {@link TypeMap.copy} method creates a fresh copy of this numeric type.
   *
   * @returns A new {@link TypeMap} instance with identical exponents
   * and percent hint.
   */
  copy(): TypeMap;

  /**
   * The {@link TypeMap.equals} method determines whether `type` has identical
   * base type exponents and percent hint as this numeric type.
   *
   * @param type - The {@link TypeMap} to compare against.
   *
   * @returns `true` if both numeric types are equal; otherwise, `false`.
   */
  equals(type: TypeMap): boolean;

  /**
   * The {@link TypeMap.get} method returns the exponent of the
   * specified `baseType`.
   *
   * @param baseType - The base type key to get exponent.
   *
   * @returns The exponent of the specified `baseType`.
   */
  get(baseType: NumUnitType): number;

  /**
   * The {@link TypeMap.hasNonPercent} method determines whether this
   * numeric type contains at least one non-zero entry other than
   * `NumericBaseType.percent`.
   *
   * @returns `true` if any non-percent base type has a non-zero power;
   * otherwise, `false`.
   */
  hasNonPercent(): boolean;

  /**
   * The {@link TypeMap.hasPercent} method determines whether this
   * numeric type contains a non-zero `NumericBaseType.percent` entry.
   *
   * @returns `true` if the percent power is non-zero; otherwise, `false`.
   */
  hasPercent(): boolean;

  /**
   * The {@link TypeMap.set} method sets the exponent of `baseType`
   * to
   * `power`.
   *
   * @param baseType - The base type key to update.
   *
   * @param power - The integer exponent to assign.
   *
   * @returns This {@link TypeMap} instance.
   *
   * @throws `RangeError` If `power` is not a safe integer.
   */
  set(baseType: NumUnitType, power: number): this;

  /**
   * The {@link TypeMap.setPercentHint} method applies `hint` to
   * this numeric type, folding any `"percent"` power into `hint`.
   *
   * @param hint - The target base type hint.
   *
   * @returns This {@link TypeMap} instance.
   */
  setPercentHint(hint: NumPercentHint): this;
}
