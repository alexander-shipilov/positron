import type { MathInvert } from "./math-invert";
import type { Numberish } from "./numberish";

/**
 * The {@link MathInvertClass} interface represents a class for creating
 * instances of {@link MathInvert}.
 *
 * @public
 */
export interface MathInvertClass {
  /**
   * Creates a new {@link MathInvert} object representing the inversion
   * (reciprocal) of a {@link NumericValue}.
   *
   * @remarks
   * Numeric argument is wrapped into a {@link UnitValue} object with the
   * `"number"` unit.
   *
   * @param arg - A number or {@link NumericValue} object.
   *
   * @throws `TypeError` If `arg` is a non-finite number.
   */
  new (arg: Numberish): MathInvert;
}
