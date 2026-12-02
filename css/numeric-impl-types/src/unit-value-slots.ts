import type { NumUnit } from "./@x/css-numeric-types";
import type { NumericValueSlots } from "./numeric-value-slots";

/**
 * The {@link UnitValueSlots} interface represents the internal slots of a
 * {@link @positron/css-numeric-types#UnitValue} instance.
 *
 * @public
 */
export interface UnitValueSlots extends NumericValueSlots {
  /**
   * The {@link UnitValueSlots.unit} read-only property returns the
   * normalized lowercase unit identifier.
   */
  readonly unit: NumUnit;

  /**
   * The {@link UnitValueSlots.value} property represents the numeric
   * magnitude of the unit value.
   */
  value: number;
}
