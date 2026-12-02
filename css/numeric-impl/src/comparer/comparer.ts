import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link Comparer} type defines the structural equality comparison
 * methods for CSS Typed OM numeric values.
 *
 * @public
 */
export type Comparer = Pick<
  ImplNumeric,
  | "areEqualNumericValues" //
  | "equalsNumericValue"
>;
