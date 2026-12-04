import type { QuantifyOne } from "../../quantify/quantify-one";
import type { QuantifyZeroOne } from "../../quantify/quantify-zero-one";

/**
 * The {@link MethodQuantify} type represents the allowed quantifiers (`"1"`
 * or `"0..1"`) for required and optional methods.
 *
 * @public
 */
export type MethodQuantify = QuantifyOne | QuantifyZeroOne;
