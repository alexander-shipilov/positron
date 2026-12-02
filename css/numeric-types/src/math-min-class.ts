import type { MathMin } from "./math-min";
import type { Numberish } from "./numberish";

/**
 * The {@link MathMinClass} interface represents a class for creating
 * instances of {@link MathMin}.
 *
 * @public
 */
export interface MathMinClass {
  /**
   * Creates a new {@link MathMin} object representing the CSS `min()`
   * function.
   *
   * @remarks
   * Numeric arguments are wrapped into {@link UnitValue} objects with
   * the `"number"` unit. All arguments are stored as separate items in the
   * {@link MathMin.values} property.
   *
   * @param args - One or more numbers or {@link NumericValue} objects.
   *
   * @throws `SyntaxError` If no arguments are passed.
   *
   * @throws `TypeError` If one or more arguments are non-finite numbers or
   * have incompatible types (for example, mixing a `<length>` with an
   * `<angle>`).
   */
  new (...args: Numberish[]): MathMin;
}
