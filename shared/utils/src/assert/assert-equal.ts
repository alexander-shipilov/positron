import { isEqual } from "../utility/is-equal";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";
import { toErrorMessage } from "./to-error-message";

/**
 * The {@link ASSERT_EQUAL_MESSAGE} constant represents the default error
 * message thrown by the {@link assertEqual} function.
 *
 * @public
 */
export const ASSERT_EQUAL_MESSAGE = "Equality assertion failed";

/**
 * The {@link assertEqual} function asserts whether the provided `value` is
 * strictly equal to the `expected` value. Returns the `value` if the assertion
 * passes, or throws an exception if it fails.
 *
 * @remarks
 * The {@link assertEqual} function uses the `===` operator to check for
 * equality.
 *
 * The {@link assertSame} function works similarly to {@link assertEqual},
 * but uses the `Object.is` function to check for equality.
 *
 * The {@link assertSameZero} function works similarly to {@link assertEqual},
 * but uses the {@link isSameZero} function to check for equality.
 *
 * @example
 * ```ts
 * import { assertEqual } from "@positron/utils";
 *
 * assertEqual(1, 1);
 * assertEqual(-0, 0);
 * // OK
 *
 * assertEqual(NaN, NaN);
 * // throws
 * ```
 *
 * @param value - The value to assert for equality.
 *
 * @param expected - The expected value.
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
export function assertEqual<TValue, TExpected extends TValue>(
  value: TValue,
  expected: TExpected,
  message: AssertMessage<TValue> = ASSERT_EQUAL_MESSAGE,
): TExpected {
  return assert(
    value,
    (actual) => isEqual(actual, expected),
    (actual) => toErrorMessage(actual, message, ASSERT_EQUAL_MESSAGE),
  );
}
