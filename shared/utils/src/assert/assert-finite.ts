import { isFiniteNumber } from "../number/is-finite-number";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_FINITE_MESSAGE} constant represents the default error
 * message thrown by the {@link assertFinite} function.
 *
 * @public
 */
export const ASSERT_FINITE_MESSAGE = "Finite number assertion failed";

/**
 * The {@link assertFinite} function asserts whether the provided `value` is a
 * finite number. Returns the `value` if the assertion passes, or throws an
 * exception if it fails.
 *
 * @example
 * ```ts
 * import { assertFinite } from "@positron/utils";
 *
 * assertFinite(0);
 * // OK
 *
 * assertFinite(Infinity);
 * assertFinite(NaN);
 * // throws
 * ```
 *
 * @param value - The value to assert for being a finite number.
 *
 * @param message - The error to be thrown if the assertion fails, or a
 * function that creates such an error.
 *
 * @returns The passed `value`.
 *
 * @throws {@link AssertException} If the assertion fails, and `message` is a
 * string or a function that returns a string.
 *
 * @throws `message` If the assertion fails and `message` is an instance of
 * `Error`.
 *
 * @throws `message(value)` If the assertion fails, and `message` is a function
 * that returns an instance of `Error`.
 *
 * @public
 */
export function assertFinite(
  value: number,
  message: AssertMessage<number> = ASSERT_FINITE_MESSAGE,
): number {
  return assert(value, isFiniteNumber, message);
}
