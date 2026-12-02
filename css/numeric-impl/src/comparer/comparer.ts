import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * @public
 */
export type Comparer = Pick<
  ImplNumeric,
  | "areEqualNumericValues" //
  | "equalsNumericValue"
>;
