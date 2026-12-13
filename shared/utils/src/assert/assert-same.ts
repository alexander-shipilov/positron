import { isSame } from "../utility/is-same";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";
import { toErrorMessage } from "./to-error-message";

/**
 * The {@link ASSERT_SAME_MESSAGE} constant represents the default error
 * message thrown by the {@link assertSame} function.
 *
 * @public
 */
export const ASSERT_SAME_MESSAGE = "Same-value equality assertion failed";

/**
 * The {@link assertSame} function determines whether the provided `value` is
 * the same as the `expected` value. Returns the `value` if the assertion
 * passes, or throws an exception if it fails.
 *
 * @remarks
 * The {@link assertSame} function uses same-value equality algorithm
 * (`Object.is`) to check for equality.
 *
 * The {@link assertEqual} function works similarly to {@link assertSame}, but
 * uses `===` operator to check for equality.
 *
 * The {@link assertSameZero} function works similarly to {@link assertSame},
 * but uses the {@link isSameZero} function to check for equality.
 *
 * @example
 * ```ts
 * import { assertSame } from "@positron/utils";
 *
 * assertSame(1, 1);
 * assertSame(NaN, NaN);
 * // OK
 *
 * assertSame(-0, 0);
 * // throws
 * ```
 *
 * @param value - The value to assert for equality to `expected`.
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
export function assertSame<TValue, TExpected extends TValue>(
  value: TValue,
  expected: TExpected,
  message: AssertMessage<TValue> = ASSERT_SAME_MESSAGE,
): TExpected {
  return assert(
    value,
    (actual) => isSame(actual, expected),
    (actual) => toErrorMessage(actual, message, ASSERT_SAME_MESSAGE),
  );
}
