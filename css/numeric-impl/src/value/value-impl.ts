import type { Classes } from "../classes/classes";
import type { Registry } from "../registry/registry";
import type { RegistryGetters } from "../registry/registry-getters";

/**
 * The {@link ValueImpl} type defines the minimal facade contract required by
 * {@link NumericValue}.
 *
 * @public
 */
export type ValueImpl = Omit<
  Classes,
  "CSSMathClamp" | "CSSMathValue" | "CSSNumericValue"
> &
  Omit<RegistryGetters, "getMathClampInternalSlots"> &
  Pick<Registry, "rectifyNumberish">;
