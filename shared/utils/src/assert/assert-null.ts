import type { Nullish } from "@positron/types";

import { isNull } from "../null/is-null";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_NULL_MESSAGE} constant represents the default error
 * message thrown by the {@link assertNull} function.
 *
 * @public
 */
export const ASSERT_NULL_MESSAGE = "Null assertion failed";

/**
 * The {@link assertNull} function asserts whether the provided `value` is
 * strictly equal to `null`. Returns the `value` if the assertion passes, or
 * throws an exception if it fails.
 *
 * @example
 * ```ts
 * import { assertNull } from "@positron/utils";
 *
 * assertNull(null);
 * // OK
 *
 * assertNull(1);
 * assertNull(undefined);
 * // throws
 * ```
 *
 * @param value - The value to assert for equality to `null`.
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
export function assertNull<TValue>(
  value: Nullish<TValue>,
  message: AssertMessage<Nullish<TValue>> = ASSERT_NULL_MESSAGE,
): null {
  return assert(value, isNull, message);
}
