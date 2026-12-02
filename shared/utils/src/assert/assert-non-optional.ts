import type { NonOptional } from "@positron/types";

import { isNonOptional } from "../utility/is-non-optional";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";

/**
 * The {@link ASSERT_NON_OPTIONAL_MESSAGE} constant represents the default error
 * message thrown by the {@link assertNonOptional} function.
 *
 * @public
 */
export const ASSERT_NON_OPTIONAL_MESSAGE = "Non-optional assertion failed";

/**
 * The {@link assertNonOptional} function asserts whether the provided `value`
 * is {@link @positron/types#NonOptional} (strictly not equal to `undefined`).
 * Returns the `value` if the assertion passes, or throws an exception if it
 * fails.
 *
 * @example
 * ```ts
 * import { assertNonOptional } from "@positron/utils";
 *
 * assertNonOptional(1);
 * assertNonOptional(null);
 * // OK
 *
 * assertNonOptional(undefined);
 * // throws
 * ```
 *
 * @param value - The value to assert for non-optionality.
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
export function assertNonOptional<TValue>(
  value: TValue,
  message: AssertMessage<TValue> = ASSERT_NON_OPTIONAL_MESSAGE,
): NonOptional<TValue> {
  return assert(value, isNonOptional, message);
}
