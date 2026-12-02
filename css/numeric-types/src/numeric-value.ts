import type { MathSum } from "./math-sum";
import type { Numberish } from "./numberish";
import type { NumericType } from "./numeric-type";
import type { UnitValue } from "./unit-value";

/**
 * The {@link NumericValue} interface is the base interface for objects that
 * represent CSS numeric values, such as `10px`, `50%`, or `calc(1px + 2em)`.
 * It provides the common methods for basic arithmetic, comparing values, and
 * converting between units.
 *
 * @public
 */
export interface NumericValue {
  /**
   * The {@link NumericValue.add} method adds a supplied number to this
   * numeric value.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   cm(value: number): UnitValue;
   *   percent(value: number): UnitValue;
   *   px(value: number): UnitValue;
   * };
   *
   * console.log(CSS.px(23).add(CSS.percent(4)).add(CSS.cm(3)).toString());
   * // >> "calc(23px + 4% + 3cm)"
   * ```
   *
   * @param values - Either numbers or {@link NumericValue} values.
   *
   * @returns A new instance of {@link MathSum}, or {@link UnitValue}
   * if `this` and every argument share the same unit.
   *
   * @throws `TypeError` If an invalid type was passed to the method.
   */
  add(...values: Numberish[]): NumericValue;

  /**
   * The {@link NumericValue.div} method divides this numeric value by the
   * supplied value.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   percent(value: number): UnitValue;
   *   px(value: number): UnitValue;
   * };
   *
   * console.log(CSS.px(24).div(CSS.percent(4)).toString());
   * // >> "calc(24px / 4%)"
   * ```
   *
   * @param values - Either numbers or {@link NumericValue} values.
   *
   * @returns A new instance of {@link MathProduct}, or {@link UnitValue}
   * if `this` and every argument are plain numbers, or all but one of them
   * are.
   *
   * @throws `TypeError` If an invalid type was passed to the method.
   *
   * @throws `RangeError` If any of `values` is, or resolves to, `0` or `-0`.
   */
  div(...values: Numberish[]): NumericValue;

  /**
   * The {@link NumericValue.equals} method returns `true` if every
   * value passed to it is the same as this numeric value, and `false`
   * otherwise.
   *
   * @remarks
   * The method compares how the values are written, not what they compute to.
   *
   * Single values, such as those represented by {@link UnitValue}, are
   * the same when they have the same {@link UnitValue.value} and
   * {@link UnitValue.unit}. Units are not converted, so `1in` is not the
   * same as `2.54cm`, even though both are one inch long.
   *
   * Calculations, such as sums represented by {@link MathSum}, are the
   * same when they are the same kind of calculation and contain the same
   * values in the same order. So `calc(1px + 2px)` is not the same as
   * `calc(2px + 1px)`, or as `3px`.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   px(value: number): UnitValue;
   * };
   *
   * console.log(CSS.px(10).equals(CSS.px(10)));
   * // >> true
   *
   * const sum = CSS.px(1).add(CSS.px(2));
   *
   * console.log(sum.equals(sum));
   * // >> true
   *
   * console.log(sum.equals(CSS.px(1).add(CSS.px(2))));
   * // >> true
   *
   * console.log(sum.equals(CSS.px(2).add(CSS.px(1))));
   * // >> false
   * ```
   *
   * @param values - Either numbers or {@link NumericValue} values. A
   * number is compared as a value without a unit.
   *
   * @returns `true` if every value passed is the same as this numeric value,
   * and `false` otherwise. If no values are passed, the method returns
   * `true`.
   */
  equals(...values: Numberish[]): boolean;

  /**
   * The {@link NumericValue.max} method returns the highest value from
   * among the `values` passed. The passed values must be of the same type.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   cm(value: number): UnitValue;
   *   in(value: number): UnitValue;
   * };
   *
   * console.log(CSS.cm(1).max(CSS.cm(2)).toString());
   * // >> "2cm"
   *
   * console.log(CSS.cm(1).max(CSS.in(0.4)).toString());
   * // >> "max(1cm, 0.4in)"
   * ```
   *
   * @param values - Either numbers or {@link NumericValue} values.
   *
   * @returns A new instance of {@link MathMax}, or {@link UnitValue}
   * if `this` and every argument share the same unit.
   *
   * @throws `TypeError` If an invalid type was passed to the method.
   */
  max(...values: Numberish[]): NumericValue;

  /**
   * The {@link NumericValue.min} method returns the lowest value from among
   * those values passed. The passed values must be of the same type.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   cm(value: number): UnitValue;
   *   in(value: number): UnitValue;
   * };
   *
   * console.log(CSS.cm(1).min(CSS.cm(2)).toString());
   * // >> "1cm"
   *
   * console.log(CSS.cm(1).min(CSS.in(0.4)).toString());
   * // >> "min(1cm, 0.4in)"
   * ```
   *
   * @param values - Either numbers or {@link NumericValue} values.
   *
   * @returns A new instance of {@link MathMin}, or {@link UnitValue}
   * if `this` and every argument share the same unit.
   *
   * @throws `TypeError` If an invalid type was passed to the method.
   */
  min(...values: Numberish[]): NumericValue;

  /**
   * The {@link NumericValue.mul} method multiplies this numeric value by
   * the supplied values.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   cm(value: number): UnitValue;
   *   percent(value: number): UnitValue;
   *   px(value: number): UnitValue;
   * };
   *
   * console.log(CSS.px(23).mul(CSS.percent(4)).mul(CSS.cm(3)).toString());
   * // >> "calc(23px * 4% * 3cm)"
   * ```
   *
   * @param values - Either numbers or {@link NumericValue} values.
   *
   * @returns A new instance of {@link MathProduct}, or {@link UnitValue}
   * if `this` and every argument are plain numbers, or all but one of them
   * are.
   *
   * @throws `TypeError` If an invalid type was passed to the method.
   */
  mul(...values: Numberish[]): NumericValue;

  /**
   * The {@link NumericValue.sub} method subtracts a supplied number from
   * this numeric value.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   cm(value: number): UnitValue;
   *   percent(value: number): UnitValue;
   *   px(value: number): UnitValue;
   * };
   *
   * console.log(CSS.px(23).sub(CSS.percent(4)).sub(CSS.cm(3)).toString());
   * // >> "calc(23px - 4% - 3cm)"
   * ```
   *
   * @param values - Either numbers or {@link NumericValue} values.
   *
   * @returns A new instance of {@link MathSum}, or {@link UnitValue}
   * if `this` and every argument share the same unit.
   *
   * @throws `TypeError` If an invalid type was passed to the method.
   */
  sub(...values: Numberish[]): NumericValue;

  /**
   * The {@link NumericValue.to} method converts a numeric value from one
   * unit to another.
   *
   * @param unit - The unit to which you want to convert.
   *
   * @returns A new instance of {@link UnitValue}.
   *
   * @throws `SyntaxError` If an invalid unit was passed to the method.
   *
   * @throws `TypeError` If this numeric value cannot be resolved to a single
   * value and type, or cannot be converted to the new unit.
   */
  to(unit: string): UnitValue;

  /**
   * The {@link NumericValue.toString} method returns a string
   * representation of this value.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   cm(value: number): UnitValue;
   *   percent(value: number): UnitValue;
   *   px(value: number): UnitValue;
   * };
   *
   * console.log(CSS.px(23).mul(CSS.percent(4)).mul(CSS.cm(3)).toString());
   * // >> "calc(23px * 4% * 3cm)"
   * ```
   */
  toString(): string;

  /**
   * The {@link NumericValue.toSum} method converts the object's value to a
   * {@link MathSum} of {@link UnitValue} values using only the specified
   * `units`, if possible. If called with no `units`, it simplifies the value
   * into a minimal sum of {@link UnitValue} values instead.
   *
   * @param units - The units to convert to.
   *
   * @returns A new instance of {@link MathSum}.
   *
   * @throws `SyntaxError` If any of `units` is not a valid unit identifier.
   *
   * @throws `TypeError` If the value cannot be expressed as a sum of
   * {@link UnitValue} values with compatible units.
   */
  toSum(...units: string[]): MathSum;

  /**
   * The {@link NumericValue."type"} method returns the type of this
   * numeric value. See {@link NumericType} for more details.
   *
   * @example
   * ```ts
   * import type { UnitValue } from "@positron/css-numeric";
   *
   * declare const CSS: {
   *   cm(value: number): UnitValue;
   *   em(value: number): UnitValue;
   *   percent(value: number): UnitValue;
   *   px(value: number): UnitValue;
   * };
   *
   * console.log(CSS.px(23).mul(CSS.cm(3)).mul(CSS.em(9)).type());
   * // >> { length: 3 }
   *
   * console.log(CSS.px(23).add(CSS.percent(50)).type());
   * // >> { length: 1, percentHint: "length" }
   * ```
   *
   * @returns A new value of {@link NumericType}.
   */
  type(): NumericType;
}
