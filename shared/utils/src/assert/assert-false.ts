import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_FALSE_MESSAGE} constant represents the default error
 * message thrown by the {@link assertFalse} function.
 *
 * @public
 */
export const ASSERT_FALSE_MESSAGE = "False assertion failed";

/**
 * The {@link assertFalse} function asserts whether the provided `value` is
 * strictly equal to `false`. Returns the `value` if the assertion passes, or
 * throws an exception if it fails.
 *
 * @example
 * ```ts
 * import { assertFalse } from "@positron/utils";
 *
 * assertFalse(false);
 * // OK
 *
 * assertFalse(1);
 * assertFalse(true);
 * assertFalse(undefined);
 * // throws
 * ```
 *
 * @param value - The value to assert for equality to `false`.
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
export function assertFalse(
  value: boolean,
  message: AssertMessage<boolean> = ASSERT_FALSE_MESSAGE,
): false {
  return assert(value, (actual): actual is false => !actual, message);
}
