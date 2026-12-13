import type { QuantifyOne } from "./quantify-one";
import type { QuantifyOneMore } from "./quantify-one-more";
import type { QuantifyZero } from "./quantify-zero";
import type { QuantifyZeroMore } from "./quantify-zero-more";
import type { QuantifyZeroOne } from "./quantify-zero-one";

/**
 * The {@link Quantify} type represents the union of all supported occurrence
 * quantifiers.
 *
 * @public
 */
export type Quantify =
  | QuantifyOne
  | QuantifyOneMore
  | QuantifyZero
  | QuantifyZeroMore
  | QuantifyZeroOne;

/**
 * The {@link QUANTIFY} constant defines an immutable dictionary of all
 * supported {@link Quantify} values.
 *
 * @public
 */
export const QUANTIFY = Object.freeze({
  One: "1",
  OneMore: "1..*",
  Zero: "0",
  ZeroMore: "0..*",
  ZeroOne: "0..1",
} as const satisfies Record<string, Quantify>);
