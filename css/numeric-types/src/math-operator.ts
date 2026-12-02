/**
 * The {@link MathOperator} type represents the union of available operators
 * provided by subclasses of {@link MathValue}.
 *
 * @public
 */
export type MathOperator =
  "clamp" | "invert" | "max" | "min" | "negate" | "product" | "sum";
