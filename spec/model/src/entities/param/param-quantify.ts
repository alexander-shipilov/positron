import type { QuantifyOne } from "../../quantify/quantify-one";
import type { QuantifyZeroMore } from "../../quantify/quantify-zero-more";
import type { QuantifyZeroOne } from "../../quantify/quantify-zero-one";

/**
 * The {@link ParamQuantify} type represents the allowed quantifiers (`"1"`,
 * `"0..1"`, or `"0..*"`) for required, optional, and rest parameters,
 * respectively.
 *
 * @public
 */
export type ParamQuantify =
  // required
  | QuantifyOne
  // rest
  | QuantifyZeroMore
  // optional
  | QuantifyZeroOne;
