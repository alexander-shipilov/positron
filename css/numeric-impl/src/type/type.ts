import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * @public
 */
export type Type = Pick<
  ImplNumeric,
  | "addNumericTypes" //
  | "createNumericTypeFromUnit"
  | "createNumericTypeFromUnitMap"
  | "invNumericType"
  | "mulNumericTypes"
>;
