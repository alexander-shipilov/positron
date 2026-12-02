import type { NumericValue } from "./numeric-value";

/**
 * The {@link UnitValue} interface represents values that contain a single
 * unit type. For example, the value `42px` (a `<dimension>`) is represented
 * by a {@link UnitValue}.
 *
 * @public
 */
export interface UnitValue extends NumericValue {
  /**
   * The {@link UnitValue.unit} read-only property returns a string
   * indicating the unit type.
   */
  readonly unit: string;

  /**
   * The {@link UnitValue.value} property represents the number of units.
   */
  value: number;
}
