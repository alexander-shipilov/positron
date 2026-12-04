import type { QuantifyOne } from "../../quantify/quantify-one";
import type { QuantifyZeroOne } from "../../quantify/quantify-zero-one";

/**
 * The {@link PropertyQuantify} type represents the allowed quantifiers (`"1"`
 * or `"0..1"`) for read-only and mutable or optional properties.
 *
 * @public
 */
export type PropertyQuantify = QuantifyOne | QuantifyZeroOne;
