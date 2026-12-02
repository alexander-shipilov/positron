import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link RegistryInitializers} type defines internal slot initialization
 * methods invoked by CSS Typed OM value constructors.
 *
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
