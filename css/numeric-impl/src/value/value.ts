import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link Value} type defines arithmetic, aggregation, and type inspection
 * operations for CSS Typed OM numeric values.
 *
 * @public
 */
export type Value = Pick<
  ImplNumeric,
  | "addNumericValues" //
  | "divNumericValues"
  | "getNumericValueType"
  | "invNumericValue"
  | "maxNumericValues"
  | "minNumericValues"
  | "mulNumericValues"
  | "negNumericValue"
  | "subNumericValues"
>;
