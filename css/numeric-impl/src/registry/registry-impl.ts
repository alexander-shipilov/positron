import type { Classes } from "../classes/classes";
import type { Type } from "../type/type";

/**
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
