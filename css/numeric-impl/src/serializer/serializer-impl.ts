import type { Classes } from "../classes/classes";
import type { RegistryGetters } from "../registry/registry-getters";

/**
 * The {@link SerializerImpl} type defines the minimal facade contract
 * required by {@link NumericSerializer}.
 *
 * @public
 */
export type SerializerImpl = Omit<Classes, "CSSNumericValue"> &
  Omit<RegistryGetters, "getNumericValueInternalSlots">;
