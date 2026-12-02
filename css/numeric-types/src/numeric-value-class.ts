import type { NumericValue } from "./numeric-value";

/**
 * The {@link NumericValueClass} type represents an abstract constructor and
 * static parser for {@link NumericValue}.
 *
 * @public
 */
export type NumericValueClass = (abstract new () => NumericValue) & {
  /**
   * The {@link NumericValueClass.parse} method creates a new instance of
   * {@link NumericValue} from a string of CSS.
   *
   * @example
   * ```ts
   * import type { NumericValueClass } from "@positron/css-numeric";
   *
   * declare const CSSNumericValue: NumericValueClass;
   *
   * const sum = CSSNumericValue.parse("calc(50% + 10px)");
   *
   * console.log(sum.constructor.name);
   * // >> "CSSMathSum"
   *
   * console.log(sum.toString());
   * // >> "calc(50% + 10px)"
   * ```
   *
   * @param cssText - A string containing a single CSS number, percentage,
   * dimension (a number with a unit, such as `"42px"`), or math function,
   * such as `calc()`, `min()`, `max()`, or `clamp()`.
   *
   * @returns A new instance of {@link NumericValue}. This is a
   * {@link UnitValue} for a number, percentage, or dimension, or one of
   * the {@link MathValue} subtypes for a math function.
   *
   * @throws `SyntaxError` If `cssText` is not a single number, percentage,
   * dimension, or math function, uses an unknown unit, or contains an
   * invalid calculation.
   */
  parse(cssText: string): NumericValue;
};
