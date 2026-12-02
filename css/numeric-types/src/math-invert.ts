import type { MathValue } from "./math-value";
import type { NumericValue } from "./numeric-value";

/**
 * The {@link MathInvert} interface represents the inverse (reciprocal) of
 * a {@link NumericValue}.
 *
 * @remarks
 * When you divide one {@link NumericValue} by another using `div()`, if
 * the divisor is a plain number, it can immediately be scaled into a value
 * of the original type.
 *
 * If the divisor is a different type, the result can't be resolved to a
 * single object. In this case, CSS represents the divisor as a
 * {@link MathInvert}.
 *
 * Generally you won't construct a {@link MathInvert} directly. It's
 * produced when `div()` is called with a divisor that isn't a plain number:
 * the result is a {@link MathProduct}, and {@link MathInvert} is the
 * operand holding that divisor - found by walking the product's operands, or
 * by checking {@link MathValue.operator} for the string "invert".
 *
 * {@link MathInvert} serializes using CSS `calc()` syntax,
 * as `calc(1 / <value>)`.
 *
 * @public
 */
export interface MathInvert extends MathValue {
  /**
   * The {@link MathInvert.value} read-only property returns the
   * {@link NumericValue} that is being inverted.
   */
  readonly value: NumericValue;
}
