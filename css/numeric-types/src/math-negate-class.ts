import type { MathNegate } from "./math-negate";
import type { Numberish } from "./numberish";

/**
 * The {@link MathNegateClass} interface represents a class for creating
 * instances of {@link MathNegate}.
 *
 * @public
 */
export interface MathNegateClass {
  /**
   * Creates a new {@link MathNegate} object representing the negation of a
   * {@link NumericValue}.
   *
   * @remarks
   * Numeric argument is wrapped into a {@link UnitValue} object with the
   * `"number"` unit.
   *
   * @param arg - A number or {@link NumericValue} object.
   *
   * @throws `TypeError` If `arg` is a non-finite number.
   */
  new (arg: Numberish): MathNegate;
}
