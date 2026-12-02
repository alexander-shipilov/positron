import type { MathValue } from "./math-value";
import type { NumericArray } from "./numeric-array";

/**
 * The {@link MathMin} interface represents the CSS `min()` function, which
 * takes one or more comma-separated values as arguments and returns the
 * smallest of them.
 *
 * @remarks
 * If all arguments are absolute values, such as pixel lengths,`min()` is
 * resolved to a single value at parse time, represented as
 * a {@link UnitValue}.
 *
 * If the `min()` expression can't be resolved to a single value at parse
 * time (say, because one of its arguments uses a relative unit like `vw`
 * or `%`), the function is represented as a {@link MathMin} object. The
 * arguments passed to `min()` (or to the {@link MathMin} constructor) are
 * exposed as the {@link MathMin.values} property.
 *
 * The {@link MathMin} represents the `min()` function, not its resolved
 * value.
 *
 * @public
 */
export interface MathMin extends MathValue {
  /**
   * The {@link MathMin.values} read-only property returns a
   * {@link NumericArray} containing the {@link NumericValue} objects
   * being compared to find the minimum.
   */
  readonly values: NumericArray;
}
