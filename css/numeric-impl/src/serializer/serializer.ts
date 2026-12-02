import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * @public
 */
export type Serializer = Pick<
  ImplNumeric,
  | "serializeMathValue" //
  | "serializeNumericValue"
  | "serializeUnitValue"
>;
