import type { ImplNumeric } from "../@x/css-numeric-impl-types";

import type { RegistryGetters } from "./registry-getters";
import type { RegistryInitializers } from "./registry-initializers";

/**
 * The {@link Registry} type defines internal slot management and value
 * rectification operations for CSS Typed OM instances.
 *
 * @public
 */
export type Registry = Pick<
  ImplNumeric,
  | "rectifyNumberish" //
  | "setUnitValueInternalValue"
> &
  RegistryGetters &
  RegistryInitializers;
