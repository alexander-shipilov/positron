import { isNonNullable } from "../null/is-non-nullable";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_NON_NULLABLE_MESSAGE} constant represents the default error
 * message thrown by the {@link assertNonNullable} function.
 *
 * @public
 */
export const ASSERT_NON_NULLABLE_MESSAGE = "Non-nullable assertion failed";

/**
 * The {@link assertNonNullable} function asserts whether the provided `value`
 * is `NonNullable` (strictly not equal to `null` or `undefined`). Returns the
 * `value` if the assertion passes, or throws an exception if it fails.
 *
 * @example
 * ```ts
 * import { assertNonNullable } from "@positron/utils";
 *
 * assertNonNullable(1);
 * // OK
 *
 * assertNonNullable(null);
 * assertNonNullable(undefined);
 * // throws
 * ```
 *
 * @param value - The value to assert for non-nullability.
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
export function assertNonNullable<TValue>(
  value: TValue,
  message: AssertMessage<TValue> = ASSERT_NON_NULLABLE_MESSAGE,
): NonNullable<TValue> {
  return assert(value, isNonNullable, message);
}
