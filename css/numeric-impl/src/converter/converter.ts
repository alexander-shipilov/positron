import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link Converter} type defines unit conversion and sum-value reduction
 * operations for CSS Typed OM numeric values.
 *
 * @public
 */
export type Converter = Pick<
  ImplNumeric,
  | "createSumValue" //
  | "toMathSum"
  | "toUnitValue"
>;
