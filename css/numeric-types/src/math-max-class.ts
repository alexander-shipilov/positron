import type { MathMax } from "./math-max";
import type { Numberish } from "./numberish";

/**
 * The {@link MathMaxClass} interface represents a class for creating
 * instances of {@link MathMax}.
 *
 * @public
 */
export interface MathMaxClass {
  /**
   * Creates a new {@link MathMax} object representing the CSS `max()`
   * function.
   *
   * @remarks
   * Numeric arguments are wrapped into {@link UnitValue} objects with
   * the `"number"` unit. All arguments are stored as separate items in the
   * {@link MathMax.values} property.
   *
   * @param args - One or more numbers or {@link NumericValue} objects.
   *
   * @throws `SyntaxError` If no arguments are passed.
   *
   * @throws `TypeError` If one or more arguments are non-finite numbers or
   * have incompatible types (for example, mixing a `<length>` with an
   * `<angle>`).
   */
  new (...args: Numberish[]): MathMax;
}
