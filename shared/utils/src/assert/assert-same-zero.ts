import { isSameZero } from "../utility/is-same-zero";

import type { AssertMessage } from "./assert-message";
import { assert } from "./assert";
import { toErrorMessage } from "./to-error-message";

/**
 * The {@link ASSERT_SAME_ZERO_MESSAGE} constant represents the default error
 * message thrown by the {@link assertSameZero} function.
 *
 * @public
 */
export const ASSERT_SAME_ZERO_MESSAGE =
  "Same-value-zero equality assertion failed";

/**
 * The {@link assertSameZero} function determines whether the provided `value`
 * is the same as the `expected` value. Returns the `value` if the assertion
 * passes, or throws an exception if it fails.
 *
 * @remarks
 * The {@link assertSameZero} function uses same-value-zero equality algorithm
 * to check for equality. This algorithm works like strict equality `===`
 * (where `-0` and `+0` are considered equal), with the exception that
 * `NaN` is considered equal to itself.
 *
 * The {@link assertEqual} function works similarly to {@link assertSameZero},
 * but uses `===` operator to check for equality.
 *
 * The {@link assertSame} function works similarly to {@link assertSameZero},
 * but uses the `Object.is` function to check for equality.
 *
 * @example
 * ```ts
 * import { assertSameZero } from "@positron/utils";
 *
 * assertSameZero(1, 1);
 * assertSameZero(NaN, NaN);
 * assertSameZero(-0, 0);
 * // OK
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
export function assertSameZero<TValue, TExpected extends TValue>(
  value: TValue,
  expected: TExpected,
  message: AssertMessage<TValue> = ASSERT_SAME_ZERO_MESSAGE,
): TExpected {
  return assert(
    value,
    (actual) => isSameZero(actual, expected),
    (actual) => toErrorMessage(actual, message, ASSERT_SAME_ZERO_MESSAGE),
  );
}
