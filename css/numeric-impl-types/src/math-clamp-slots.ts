import type { NumNumericValue } from "./@x/css-numeric-types";
import type { NumericValueSlots } from "./numeric-value-slots";

/**
 * The {@link MathClampSlots} interface represents the internal slots
 * of a {@link @positron/css-numeric-types#MathClamp} instance.
 *
 * @public
 */
export interface MathClampSlots extends NumericValueSlots {
  /**
   * The {@link MathClampSlots.lower} read-only property returns the
   * lower bound operand.
   */
  readonly lower: NumNumericValue;

  /**
   * The {@link MathClampSlots.upper} read-only property returns the
   * upper bound operand.
   */
  readonly upper: NumNumericValue;

  /**
   * The {@link MathClampSlots.value} read-only property returns the
   * preferred value operand.
   */
  readonly value: NumNumericValue;
}
