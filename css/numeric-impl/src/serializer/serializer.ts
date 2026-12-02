import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link Serializer} type defines CSSOM serialization operations for
 * numeric values and math expressions.
 *
 * @public
 */
export type Serializer = Pick<
  ImplNumeric,
  | "serializeMathValue" //
  | "serializeNumericValue"
  | "serializeUnitValue"
>;
