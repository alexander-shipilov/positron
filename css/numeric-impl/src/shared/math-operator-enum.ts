import type { NumMathOperator } from "../@x/css-numeric-types";

/**
 * @public
 */
export type MathOperatorEnum = {
  readonly [Key in NumMathOperator as Capitalize<Key>]: Key;
};
