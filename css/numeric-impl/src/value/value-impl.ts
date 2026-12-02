import type { Classes } from "../classes/classes";
import type { Registry } from "../registry/registry";
import type { RegistryGetters } from "../registry/registry-getters";

/**
 * @public
 */
export type ValueImpl = Omit<
  Classes,
  "CSSMathClamp" | "CSSMathValue" | "CSSNumericValue"
> &
  Omit<RegistryGetters, "getMathClampInternalSlots"> &
  Pick<Registry, "rectifyNumberish">;
