import type { QuantifyOne } from "../../quantify/quantify-one";
import type { QuantifyZeroOne } from "../../quantify/quantify-zero-one";

/**
 * The {@link TypeParamQuantify} type represents the allowed quantifiers
 * (`"1"` or `"0..1"`) for required and optional generic type parameters.
 *
 * @public
 */
export type TypeParamQuantify =
  // required
  | QuantifyOne
  // optional
  | QuantifyZeroOne;
