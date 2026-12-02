import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link RegistryGetters} type defines internal slot accessor methods
 * exposed by a {@link Registry}.
 *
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
