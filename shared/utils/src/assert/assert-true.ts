import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_TRUE_MESSAGE} constant represents the default error
 * message thrown by the {@link assertTrue} function.
 *
 * @public
 */
export const ASSERT_TRUE_MESSAGE = "True assertion failed";

/**
 * The {@link assertTrue} function asserts whether the provided `value` is
 * strictly equal to `true`. Returns the `value` if the assertion passes, or
 * throws an exception if it fails.
 *
 * @example
 * ```ts
 * import { assertTrue } from "@positron/utils";
 *
 * assertTrue(true);
 * // OK
 *
 * assertTrue(1);
 * assertTrue(false);
 * assertTrue(undefined);
 * // throws
 * ```
 *
 * @param value - The value to assert for equality to `true`.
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
export function assertTrue(
  value: boolean,
  message: AssertMessage<boolean> = ASSERT_TRUE_MESSAGE,
): true {
  return assert(value, (actual): actual is true => actual, message);
}
