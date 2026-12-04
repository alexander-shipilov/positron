import type { QuantifyOne } from "./quantify-one";
import type { QuantifyZeroMore } from "./quantify-zero-more";
import type { QuantifyZeroOne } from "./quantify-zero-one";

/**
 * The {@link Quantify} type represents the union of all cardinality and
 * mutability quantifiers supported in specification models.
 *
 * @public
 */
export type Quantify = QuantifyOne | QuantifyZeroMore | QuantifyZeroOne;

/**
 * The {@link QUANTIFY} constant defines a frozen lookup object of all
 * {@link Quantify} literals.
 *
 * @public
 */
export const QUANTIFY = Object.freeze({
  One: "1",
  ZeroMore: "0..*",
  ZeroOne: "0..1",
} as const satisfies Record<string, Quantify>);
