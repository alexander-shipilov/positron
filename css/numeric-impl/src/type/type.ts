import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link Type} type defines type algebra and construction operations for
 * CSS Typed OM numeric types.
 *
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
