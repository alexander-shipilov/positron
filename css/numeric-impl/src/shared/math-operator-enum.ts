import type { NumMathOperator } from "../@x/css-numeric-types";

/**
 * The {@link MathOperatorEnum} type maps capitalized operator names to
 * their lowercase CSS math operator string literals.
 *
 * @public
 */
export type MathOperatorEnum = {
  readonly [Key in NumMathOperator as Capitalize<Key>]: Key;
};
