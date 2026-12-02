import type { MathOperatorEnum } from "./math-operator-enum";

/**
 * The {@link MATH_OPERATOR} constant defines frozen operator name literals
 * for all CSS Typed OM math value classes.
 *
 * @public
 */
export const MATH_OPERATOR: MathOperatorEnum = Object.freeze({
  Clamp: "clamp",
  Invert: "invert",
  Max: "max",
  Min: "min",
  Negate: "negate",
  Product: "product",
  Sum: "sum",
});
