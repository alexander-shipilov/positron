import type { NumUnit } from "./@x/css-numeric-types";

/**
 * The {@link UnitMap} interface represents an internal map of
 * CSS numeric units to integer exponents used in sum value and unit
 * reduction algorithms.
 *
 * @public
 */
export interface UnitMap extends ReadonlyMap<NumUnit, number> {
  /**
   * The {@link UnitMap.equals} method compares this unit map for equality with
   * `map`.
   *
   * @param map - The {@link UnitMap} to compare against.
   *
   * @returns `true` if both maps contain identical units with identical
   * powers; otherwise, `false`.
   */
  equals(map: UnitMap): boolean;

  /**
   * The {@link UnitMap.mul} method multiplies this unit map with `units` by
   * summing exponents of matching units.
   *
   * @remarks
   * Implements the CSS Typed OM `product of two unit maps` algorithm:
   *
   * {@link https://www.w3.org/TR/css-typed-om-1/#product-of-two-unit-maps}
   *
   * @param units - The {@link UnitMap} to multiply with.
   *
   * @returns A new {@link UnitMap} containing the combined unit
   * exponents.
   */
  mul(units: UnitMap): UnitMap;

  /**
   * The {@link UnitMap.set} method checks whether `value` is a safe integer
   * (an exponent) and stores an entry for `unit`.
   *
   * @param unit - The identifier of the unit of measurement to be updated.
   *
   * @param value - The integer exponent to be associated with `unit`.
   *
   * @returns The current instance of {@link UnitMap}.
   *
   * @throws `RangeError` If `value` is not a safe integer.
   */
  set(unit: NumUnit, value: number): this;
}
