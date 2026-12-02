import type { UnitValue } from "./unit-value";

/**
 * The {@link UnitValueClass} interface represents a class for creating
 * instances of {@link UnitValue}.
 *
 * @public
 */
export interface UnitValueClass {
  /**
   * Creates a new {@link UnitValue} object representing values that contain
   * a single unit type. For example, `"42px"` is represented by a
   * {@link UnitValue}.
   *
   * @param value - A number indicating the number of units.
   *
   * @param unit - A string indicating the type of unit.
   *
   * @throws `TypeError` If `value` is non-finite or `unit` is invalid.
   */
  new (value: number, unit: string): UnitValue;
}
