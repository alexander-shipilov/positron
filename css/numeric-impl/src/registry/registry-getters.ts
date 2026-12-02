import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * @public
 */
export type RegistryGetters = Pick<
  ImplNumeric,
  | "getMathClampInternalSlots"
  | "getMathUnaryInternalSlots"
  | "getMathVariadicInternalSlots"
  | "getNumericValueInternalSlots"
  | "getUnitValueInternalSlots"
>;
