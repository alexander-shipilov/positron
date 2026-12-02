import type { NumNumericValue } from "./@x/css-numeric-types";
import type { NumericValueSlots } from "./numeric-value-slots";

/**
 * The {@link MathUnarySlots} interface represents the internal slots
 * of {@link @positron/css-numeric-types#MathUnary} instances that accept
 * single operand.
 *
 * @public
 */
export interface MathUnarySlots extends NumericValueSlots {
  /**
   * The {@link MathUnarySlots.value} read-only property returns the
   * single operand of the unary math expression.
   */
  readonly value: NumNumericValue;
}
