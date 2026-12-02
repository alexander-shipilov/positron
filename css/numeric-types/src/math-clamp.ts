import type { MathValue } from "./math-value";
import type { NumericValue } from "./numeric-value";

/**
 * The {@link MathClamp} interface represents the CSS `clamp()` function,
 * which takes three arguments: a minimum, preferred, and maximum value, and
 * returns the preferred value, clamped between the minimum and maximum.
 *
 * @remarks
 * If all three arguments are absolute values, such as pixel lengths,
 * `clamp()` is resolved to a single value at parse time, represented as a
 * {@link UnitValue}. If the `clamp()` expression can't be resolved to a
 * single value at parse time (say, because one of its arguments uses a
 * relative unit like `vw` or `%`), the function is represented as a
 * {@link MathClamp} object. And the three arguments passed to `clamp()`
 * (or to the {@link MathClamp} constructor) are exposed as the
 * {@link MathClamp.lower}, {@link MathClamp.value}, and
 * {@link MathClamp.upper} properties.
 *
 * The {@link MathClamp} represents the `clamp()` function, not its
 * resolved value.
 *
 * @public
 */
export interface MathClamp extends MathValue {
  /**
   * The {@link MathClamp.lower} read-only property returns a
   * {@link NumericValue} object representing the minimum value.
   */
  readonly lower: NumericValue;

  /**
   * The {@link MathClamp.upper} read-only property returns a
   * {@link NumericValue} object representing the maximum value.
   */
  readonly upper: NumericValue;

  /**
   * The {@link MathClamp.value} read-only property returns a
   * {@link NumericValue} instance representing the preferred value.
   */
  readonly value: NumericValue;
}
