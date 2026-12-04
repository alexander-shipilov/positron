import type { NullLike } from "../null/null-like";
import type { Nullable } from "../null/nullable";
import { isNullLike } from "../null/is-null-like";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_NULL_LIKE_MESSAGE} constant represents the default error
 * message thrown by the {@link assertNullLike} function.
 *
 * @public
 */
export const ASSERT_NULL_LIKE_MESSAGE = "Null-like assertion failed";

/**
 * The {@link assertNullLike} function asserts whether the provided `value` is
 * a {@link NullLike} value. Returns the `value` if the assertion passes, or
 * throws an exception if it fails.
 *
 * @example
 * ```ts
 * import { assertNullLike } from "@positron/utils";
 *
 * assertNullLike(null);
 * assertNullLike(undefined);
 * // OK
 *
 * assertNullLike(1);
 * // throws
 * ```
 *
 * @param value - The value to assert.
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
export function assertNullLike<TValue>(
  value: Nullable<TValue>,
  message: AssertMessage<Nullable<TValue>> = ASSERT_NULL_LIKE_MESSAGE,
): NullLike {
  return assert(value, isNullLike, message);
}
