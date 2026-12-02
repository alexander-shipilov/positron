import type { ImplNumeric } from "../@x/css-numeric-impl-types";
import type { RegistryGetters } from "../registry/registry-getters";
import type { RegistryInitializers } from "../registry/registry-initializers";
import type { Value } from "../value/value";

/**
 * @public
 */
export type FactoryImpl = Omit<
  RegistryGetters,
  "getNumericValueInternalSlots"
> &
  Omit<Value, "invNumericValue" | "negNumericValue"> &
  Pick<
    ImplNumeric,
    | "equalsNumericValue"
    | "getMathValueOperator"
    | "parse"
    | "serializeNumericValue"
    | "setUnitValueInternalValue"
    | "toMathSum"
    | "toUnitValue"
  > &
  RegistryInitializers;
