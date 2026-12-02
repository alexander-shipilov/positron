import type { MathValue } from "./math-value";
import type { NumericArray } from "./numeric-array";

/**
 * The {@link MathProduct} interface represents the product of two or more
 * {@link NumericValue} values - in cases where the result can't be
 * represented as a single value.
 *
 * @remarks
 * A {@link MathProduct} is produced whenever a multiplication or division
 * can't be resolved to a single value. This happens when any of the values
 * is itself a calculation rather than a single unit value — for example,
 * multiplying or dividing a sum such as `1px + 2%`. It also happens for a
 * multiplication when more than one value has a unit, for example
 * `10px * 20px` or a length times a percentage, and for a division whenever
 * a divisor has a unit, for example `10px / 2px` or `10 / 2px`.
 *
 * The `mul()` function returns a single {@link UnitValue} only if every
 * value is a {@link UnitValue} and all of them, or all but one, are plain
 * numbers.
 *
 * The `div()` function works the same way, except that every divisor must be
 * a plain number. Otherwise, both methods return a {@link MathProduct}.
 *
 * The {@link MathProduct} object represents the product expression
 * itself, not a resolved value.
 *
 * @public
 */
export interface MathProduct extends MathValue {
  /**
   * The {@link MathProduct.values} read-only property returns a
   * {@link NumericArray} containing the {@link NumericValue} objects
   * being multiplied together.
   */
  readonly values: NumericArray;
}
