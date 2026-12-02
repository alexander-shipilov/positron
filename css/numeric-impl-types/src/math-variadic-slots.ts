import type { NumNumericValue } from "./@x/css-numeric-types";
import type { NumericValueSlots } from "./numeric-value-slots";

/**
 * The {@link MathVariadicSlots} interface represents the internal slots of
 * a {@link @positron/css-numeric-types#MathVariadic} instance.
 *
 * @public
 */
export interface MathVariadicSlots extends NumericValueSlots {
  /**
   * The {@link MathVariadicSlots.values} read-only property returns the
   * non-empty list of operands in the variadic math expression.
   */
  readonly values: readonly [NumNumericValue, ...NumNumericValue[]];
}
