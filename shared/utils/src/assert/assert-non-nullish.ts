import type { NonNullish } from "@positron/types";

import { isNonNullish } from "../null/is-non-nullish";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_NON_NULLISH_MESSAGE} constant represents the default error
 * message thrown by the {@link assertNonNullish} function.
 *
 * @public
 */
export const ASSERT_NON_NULLISH_MESSAGE = "Non-nullish assertion failed";

/**
 * The {@link assertNonNullish} function asserts whether the provided `value`
 * is a {@link @positron/types#NonNullish} value (strictly not equal to
 * `null`). Returns the `value` if the assertion passes, or throws an exception
 * if it fails.
 *
 * @example
 * ```ts
 * import { assertNonNullish } from "@positron/utils";
 *
 * assertNonNullish(1);
 * assertNonNullish(undefined);
 * // OK
 *
 * assertNonNullish(null);
 * // throws
 * ```
 *
 * @param value - The value to assert for non-nullishness.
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
export function assertNonNullish<TValue>(
  value: TValue,
  message: AssertMessage<TValue> = ASSERT_NON_NULLISH_MESSAGE,
): NonNullish<TValue> {
  return assert(value, isNonNullish, message);
}
