import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_UNDEFINED_MESSAGE} constant represents the default error
 * message thrown by the {@link assertUndefined} function.
 *
 * @public
 */
export const ASSERT_UNDEFINED_MESSAGE = "Undefined assertion failed";

/**
 * The {@link assertUndefined} function asserts whether the provided `value` is
 * strictly equal to `undefined`. Returns the `value` if the assertion passes,
 * or throws an exception if it fails.
 *
 * @example
 * ```ts
 * import { assertUndefined } from "@positron/utils";
 *
 * assertUndefined(undefined);
 * // OK
 *
 * assertUndefined(1);
 * assertUndefined(false);
 * assertUndefined(null);
 * // throws
 * ```
 *
 * @param value - The value to assert for equality to `undefined`.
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
export function assertUndefined(
  value: unknown,
  message: AssertMessage = ASSERT_UNDEFINED_MESSAGE,
): undefined {
  // eslint-disable-next-line @typescript-eslint/no-confusing-void-expression
  return assert(value, (actual) => actual === undefined, message);
}
