import { isSameInstance } from "@positron/utils";

import type { ImplUnitMap } from "../@x/css-numeric-impl-types";
import type { NumUnit } from "../@x/css-numeric-types";
import { toPower } from "../shared/to-power";

/**
 * The {@link UnitMap} class represents a mapping of CSS unit
 * identifiers to safe integer powers used in
 * {@link @positron/css-numeric-impl-types#UnitMap} terms.
 *
 * @remarks
 * {@link https://www.w3.org/TR/css-typed-om-1/#sum-value-unit-map}
 *
 * @public
 */
export class UnitMap extends Map<NumUnit, number> implements ImplUnitMap {
  /**
   * The {@link UnitMap.equals} method compares this unit map for
   * equality with `map`.
   *
   * @param map - The {@link UnitMap} to compare against.
   *
   * @returns `true` if both maps contain identical units with identical
   * powers; otherwise, `false`.
   */
  public equals(map: ImplUnitMap): boolean {
    return (
      isSameInstance(map, this, UnitMap) &&
      this.size === map.size &&
      [...this].every(([unit, power]) => power === map.get(unit))
    );
  }

  /**
   * The {@link UnitMap.mul} method multiplies this unit map with
   * `units` by summing exponents of matching units.
   *
   * @remarks
   * {@link https://www.w3.org/TR/css-typed-om-1/#product-of-two-unit-maps}
   *
   * @param units - The {@link UnitMap} to multiply with.
   *
   * @returns A new {@link UnitMap} containing the combined unit
   * exponents.
   */
  public mul(units: ImplUnitMap): ImplUnitMap {
    const result = new UnitMap(this);

    for (const [unit, power] of units) {
      const nextPower = (result.get(unit) ?? 0) + power;

      if (nextPower === 0) {
        result.delete(unit);
      } else {
        result.set(unit, nextPower);
      }
    }

    return result;
  }

  /**
   * The {@link UnitMap.set} override method validates that `value` is a
   * safe integer power before storing the entry for `unit`.
   *
   * @param unit - The unit identifier key to update.
   *
   * @param value - The integer exponent to associate with `unit`.
   *
   * @returns This {@link UnitMap} instance.
   *
   * @throws `RangeError` If `value` is not a safe integer.
   */
  public override set(unit: NumUnit, value: number): this {
    return super.set(unit, toPower(value));
  }
}
