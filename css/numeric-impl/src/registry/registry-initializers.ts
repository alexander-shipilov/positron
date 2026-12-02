import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * @public
 */
export type RegistryInitializers = Pick<
  ImplNumeric,
  | "initMathClamp"
  | "initMathInvert"
  | "initMathMax"
  | "initMathMin"
  | "initMathNegate"
  | "initMathProduct"
  | "initMathSum"
  | "initUnitValue"
>;
