import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * @public
 */
export type Converter = Pick<
  ImplNumeric,
  | "createSumValue" //
  | "toMathSum"
  | "toUnitValue"
>;
