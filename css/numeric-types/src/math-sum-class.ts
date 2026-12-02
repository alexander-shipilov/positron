import type { MathSum } from "./math-sum";
import type { Numberish } from "./numberish";

/**
 * The {@link MathSumClass} interface represents a class for creating
 * instances of {@link MathSum}.
 *
 * @public
 */
export interface MathSumClass {
  /**
   * Creates a new {@link MathSum} object representing the sum of the
   * arguments passed into it.
   *
   * @remarks
   * Numeric arguments are wrapped into {@link UnitValue} objects with
   * the `"number"` unit. All arguments are stored as separate items in the
   * {@link MathSum.values} property.
   *
   * @param args - One or more numbers or {@link NumericValue} objects.
   *
   * @throws `SyntaxError` If no arguments are passed.
   *
   * @throws `TypeError` If one or more arguments are non-finite numbers or
   * have incompatible types (for example, mixing a `<length>` with an
   * `<angle>`).
   */
  new (...args: Numberish[]): MathSum;
}
