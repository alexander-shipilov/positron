import type { MathOperator } from "./math-operator";
import type { NumericValue } from "./numeric-value";

/**
 * The {@link MathValue} interface represents complex numeric values
 * produced by the CSS operators (i.e. addition, production) and functions
 * (i.e. `min()`, `max()`, `clamp()`).
 *
 * @public
 */
export interface MathValue extends NumericValue {
  /**
   * The {@link MathValue.operator} property returns the operator that the
   * current subtype represents.
   *
   * @remarks
   * For example, if the current {@link MathValue} subtype is
   * {@link MathSum}, this property will return the string `"sum"`.
   */
  readonly operator: MathOperator;
}
