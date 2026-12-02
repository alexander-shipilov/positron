import type { NonFalsy } from "@positron/types";

import { isNonFalsy } from "../falsy/is-non-falsy";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_NON_FALSY_MESSAGE} constant represents the default error
 * message thrown by the {@link assertNonFalsy} function.
 *
 * @public
 */
export const ASSERT_NON_FALSY_MESSAGE = "Non-falsy assertion failed";

/**
 * The {@link assertNonFalsy} function asserts whether the provided `value` is
 * {@link @positron/types#NonFalsy}. Returns the `value` if the assertion
 * passes, or throws an exception if it fails.
 *
 * @example
 * ```ts
 * import { assertNonFalsy } from "@positron/utils";
 *
 * assertNonFalsy(1);
 * assertNonFalsy("foo");
 * // OK
 *
 * assertNonFalsy(0);
 * assertNonFalsy("");
 * // throws
 * ```
 *
 * @param value - The value to assert for being non-falsy.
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
export function assertNonFalsy<TValue>(
  value: TValue,
  message: AssertMessage<TValue> = ASSERT_NON_FALSY_MESSAGE,
): NonFalsy<TValue> {
  return assert(value, isNonFalsy, message);
}
