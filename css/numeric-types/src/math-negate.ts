import type { MathValue } from "./math-value";
import type { NumericValue } from "./numeric-value";

/**
 * The {@link MathNegate} interface represents the negation of a
 * {@link NumericValue}.
 *
 * @remarks
 * {@link MathNegate} corresponds to applying unary minus to a numeric
 * value (`x` becomes `-x`).
 *
 * Generally you won't construct a {@link MathNegate} directly. It's produced
 * by the internal negation step that `sub()` applies to its arguments before
 * adding them: negating a {@link MathSum}, {@link MathProduct},
 * {@link MathMin}, {@link MathMax}, {@link MathClamp}, or {@link MathInvert}
 * wraps it in a {@link MathNegate}. Negating a plain {@link UnitValue} (a
 * length, percentage, etc.) instead flips the sign of its value directly, so
 * subtracting simple values doesn't normally produce a {@link MathNegate}.
 *
 * A {@link MathNegate} can also appear when reading a computed value: for
 * example, `get()` on a property set with a `calc()` expression that
 * subtracts a value returns a {@link MathSum} whose operands may include
 * a {@link MathNegate}. You can identify it by checking the
 * {@link MathValue.operator} property for the "negate" value.
 *
 * {@link MathNegate} serializes using CSS `calc()` syntax, as `calc(-<value>)`.
 *
 * @public
 */
export interface MathNegate extends MathValue {
  /**
   * The {@link MathNegate.value} read-only property returns the
   * {@link NumericValue} that is being negated.
   */
  readonly value: NumericValue;
}
