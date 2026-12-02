import type { PercentHint } from "./percent-hint";

/**
 * The {@link NumericType} interface represents a numeric type dictionary.
 *
 * @remarks
 * For each property except {@link NumericType.percentHint}, the value is
 * an integer representing the power of that unit.
 *
 * The {@link NumericType.percentHint} property is a base type other than
 * `"percent"` that indicates the type of value that the percent is applied
 * to.
 *
 * @public
 */
export interface NumericType {
  /**
   * The {@link NumericType.angle} property represents the power of `<angle>`
   * unit.
   *
   * @example
   * ```ts
   *  import type { UnitValue } from "@positron/css-numeric";
   *
   *  declare const CSS: {
   *    deg(value: number): UnitValue;
   *    grad(value: number): UnitValue;
   *  };
   *
   *  console.log(CSS.deg(1).mul(CSS.grad(1)).type());
   *  // >> { angle: 2 }
   * ```
   */
  angle?: number;

  /**
   * The {@link NumericType.flex} property represents the power of `<flex>`
   * unit.
   *
   * @example
   * ```ts
   *  import type { UnitValue } from "@positron/css-numeric";
   *
   *  declare const CSS: {
   *    fr(value: number): UnitValue;
   *  };
   *
   *  console.log(CSS.fr(1).mul(CSS.fr(1)).type());
   *  // >> { flex: 2 }
   * ```
   */
  flex?: number;

  /**
   * The {@link NumericType.frequency} property represents the power of
   * `<frequency>` unit.
   *
   * @example
   * ```ts
   *  import type { UnitValue } from "@positron/css-numeric";
   *
   *  declare const CSS: {
   *    Hz(value: number): UnitValue;
   *    kHz(value: number): UnitValue;
   *  };
   *
   *  console.log(CSS.Hz(1).mul(CSS.kHz(1)).type());
   *  // >> { frequency: 2 }
   * ```
   */
  frequency?: number;

  /**
   * The {@link NumericType.length} property represents the power of `<length>`
   * unit.
   *
   * @example
   * ```ts
   *  import type { UnitValue } from "@positron/css-numeric";
   *
   *  declare const CSS: {
   *    em(value: number): UnitValue;
   *    px(value: number): UnitValue;
   *  };
   *
   *  console.log(CSS.px(1).mul(CSS.em(2)).type());
   *  // >> { length: 2 }
   * ```
   */
  length?: number;

  /**
   * The {@link NumericType.percent} property represents the power of
   * `<percentage>` unit.
   *
   * @example
   * ```ts
   *  import type { UnitValue } from "@positron/css-numeric";
   *
   *  declare const CSS: {
   *    percent(value: number): UnitValue;
   *    px(value: number): UnitValue;
   *  };
   *
   *  console.log(CSS.px(1).mul(CSS.percent(50)).type());
   *  // >> { length: 1, percent: 1 }
   *
   *  console.log(CSS.percent(25).mul(CSS.percent(50)).type());
   *  // >> { percent: 2 }
   * ```
   */
  percent?: number;

  /**
   * The {@link NumericType.percentHint} property is a base type other than
   * `"percent"` that indicates the type of value that the percent is applied
   * to.
   *
   * @remarks
   * It indicates that the type actually holds a percentage, but that
   * percentage will eventually resolve to the hinted base type, and so has
   * been replaced with it in the type.
   *
   * @example
   * ```ts
   *  import type { UnitValue } from "@positron/css-numeric";
   *
   *  declare const CSS: {
   *    percent(value: number): UnitValue;
   *    px(value: number): UnitValue;
   *  };
   *
   *  console.log(CSS.px(1).add(CSS.percent(50)).type());
   *  // >> { length: 1, percentHint: "length" }
   * ```
   */
  percentHint?: PercentHint;

  /**
   * The {@link NumericType.resolution} property represents the power of
   * `<resolution>` unit.
   *
   * @example
   * ```ts
   *  import type { UnitValue } from "@positron/css-numeric";
   *
   *  declare const CSS: {
   *    dpi(value: number): UnitValue;
   *    dppx(value: number): UnitValue;
   *  };
   *
   *  console.log(CSS.dpi(1).mul(CSS.dppx(50)).type());
   *  // >> { resolution: 2 }
   * ```
   */
  resolution?: number;

  /**
   * The {@link NumericType.time} property represents the power of `<time>`
   * unit.
   *
   * @example
   * ```ts
   *  import type { UnitValue } from "@positron/css-numeric";
   *
   *  declare const CSS: {
   *    ms(value: number): UnitValue;
   *    s(value: number): UnitValue;
   *  };
   *
   *  console.log(CSS.s(1).mul(CSS.ms(1)).type());
   *  // >> { time: 2 }
   * ```
   */
  time?: number;
}
