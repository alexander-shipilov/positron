import type { MathValue } from "./math-value";
import type { NumericArray } from "./numeric-array";

/**
 * The {@link MathMax} interface represents the CSS `max()` function, which
 * takes one or more comma-separated values as arguments and returns the
 * largest of them.
 *
 * @remarks
 * If all arguments are absolute values, such as pixel lengths,`max()` is
 * resolved to a single value at parse time, represented as a {@link
 * UnitValue}.
 *
 * If the `max()` expression can't be resolved to a single value at parse time
 * (say, because one of its arguments uses a relative unit like `vw` or `%`),
 * the function is represented as a {@link MathMax} object. The arguments
 * passed to `max()` (or to the {@link MathMax} constructor) are exposed as
 * the {@link MathMax.values} property.
 *
 * The {@link MathMax} represents the `max()` function, not its resolved
 * value.
 *
 * @public
 */
export interface MathMax extends MathValue {
  /**
   * The {@link MathMax.values} read-only property returns a
   * {@link NumericArray} containing the {@link NumericValue} objects
   * being compared to find the maximum.
   */
  readonly values: NumericArray;
}
