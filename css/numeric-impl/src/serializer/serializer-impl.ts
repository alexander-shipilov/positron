import type { Classes } from "../classes/classes";
import type { RegistryGetters } from "../registry/registry-getters";

/**
 * @public
 */
export type SerializerImpl = Omit<Classes, "CSSNumericValue"> &
  Omit<RegistryGetters, "getNumericValueInternalSlots">;
