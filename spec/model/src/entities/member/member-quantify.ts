import type { QuantifyOne } from "../../quantify/quantify-one";
import type { QuantifyZeroOne } from "../../quantify/quantify-zero-one";

/**
 * The {@link MemberQuantify} type represents the allowed quantifiers (`"1"`,
 * `"0..1"` or `"0"`) for required, optional and `never` members (properties,
 * methods).
 *
 * @public
 */
export type MemberQuantify = QuantifyOne | QuantifyZeroOne;
