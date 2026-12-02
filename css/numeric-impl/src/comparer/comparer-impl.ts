import type { Classes } from "../classes/classes";
import type { Registry } from "../registry/registry";
import type { RegistryGetters } from "../registry/registry-getters";

/**
 * @public
 */
export type ComparerImpl = Omit<Classes, "CSSMathValue" | "CSSNumericValue"> &
  Omit<RegistryGetters, "getNumericValueInternalSlots"> &
  Pick<Registry, "rectifyNumberish">;
