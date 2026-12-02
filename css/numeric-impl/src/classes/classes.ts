import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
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
