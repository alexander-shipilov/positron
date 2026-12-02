import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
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
