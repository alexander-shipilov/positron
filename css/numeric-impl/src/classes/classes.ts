import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link Classes} type defines the dictionary of concrete and abstract
 * CSS Typed OM numeric value constructors created by
 * {@link Factory}.
 *
 * @public
 */
export type Classes = Pick<
  ImplNumeric,
  | "CSSMathClamp" //
  | "CSSMathInvert"
  | "CSSMathMax"
  | "CSSMathMin"
  | "CSSMathNegate"
  | "CSSMathProduct"
  | "CSSMathSum"
  | "CSSMathValue"
  | "CSSNumericValue"
  | "CSSUnitValue"
>;
