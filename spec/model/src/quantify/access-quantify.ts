import type { QuantifyOne } from "./quantify-one";
import type { QuantifyZeroOne } from "./quantify-zero-one";

/**
 * The {@link AccessQuantify} type represents the mutability quantifier of a
 * variable or property (`"1"` for read-only, `"0..1"` for read-write).
 *
 * @public
 */
export type AccessQuantify =
  // read-only
  | QuantifyOne
  // read-write
  | QuantifyZeroOne;

/**
 * The {@link ACCESS_QUANTIFY} constant defines a frozen lookup object
 * mapping access modes (`ReadOnly`, `ReadWrite`) to {@link AccessQuantify}
 * literals.
 *
 * @public
 */
export const ACCESS_QUANTIFY = Object.freeze({
  ReadOnly: "1",
  ReadWrite: "0..1",
} as const satisfies Record<string, AccessQuantify>);
