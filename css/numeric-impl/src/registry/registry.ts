import type { ImplNumeric } from "../@x/css-numeric-impl-types";

import type { RegistryGetters } from "./registry-getters";
import type { RegistryInitializers } from "./registry-initializers";

/**
 * @public
 */
export type Registry = Pick<
  ImplNumeric,
  | "rectifyNumberish" //
  | "setUnitValueInternalValue"
> &
  RegistryGetters &
  RegistryInitializers;
