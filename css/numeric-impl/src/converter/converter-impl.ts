import type { Classes } from "../classes/classes";
import type { RegistryGetters } from "../registry/registry-getters";
import type { Type } from "../type/type";

/**
 * @public
 */
export type ConverterImpl = Omit<Classes, "CSSMathValue" | "CSSNumericValue"> &
  Omit<RegistryGetters, "getNumericValueInternalSlots"> &
  Pick<Type, "addNumericTypes" | "createNumericTypeFromUnitMap">;
