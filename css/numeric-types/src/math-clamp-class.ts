import type { MathClamp } from "./math-clamp";
import type { Numberish } from "./numberish";

/**
 * The {@link MathClampClass} interface represents a class for creating
 * instances of {@link MathClamp}.
 *
 * @public
 */
export interface MathClampClass {
  /**
   * Creates a new {@link MathClamp} object representing a CSS `clamp()`
   * function.
   *
   * @remarks
   * Numeric arguments are wrapped into {@link UnitValue} objects with the
   * `"number"` unit.
   *
   * @param lower - A number or {@link NumericValue} that represents the
   * minimum value.
   *
   * @param value - A number or {@link NumericValue} that represents the
   * preferred value.
   *
   * @param upper - A number or {@link NumericValue} that represents the
   * maximum value.
   *
   * @throws `TypeError` If one or more arguments are non-finite numbers or
   * have incompatible types (for example, mixing a `<length>` with
   * an `<angle>`).
   */
  new (lower: Numberish, value: Numberish, upper: Numberish): MathClamp;
}
