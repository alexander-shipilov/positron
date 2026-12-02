import type { Classes } from "../classes/classes";
import type { Type } from "../type/type";

/**
 * The {@link RegistryImpl} type defines the minimal facade contract required
 * by {@link NumericRegistry}.
 *
 * @public
 */
export type RegistryImpl = Pick<Classes, "CSSUnitValue"> &
  Pick<
    Type,
    | "addNumericTypes"
    | "createNumericTypeFromUnit"
    | "invNumericType"
    | "mulNumericTypes"
  >;
