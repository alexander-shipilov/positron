import type { TypeGuard } from "../utility/type-guard";
import { never } from "../never/never";

import type { AssertMessage } from "./assert-message";
import { AssertException } from "./assert-exception";
import { toErrorMessage } from "./to-error-message";

/**
 * The {@link ASSERT_MESSAGE} constant represents the default error message
 * thrown by the {@link (assert:1)} function.
 *
 * @public
 */
export const ASSERT_MESSAGE = "Assertion failed";

/**
 * The {@link (assert:1)} function asserts whether the passed `value` matches
 * the specified type. Returns the `value` if the assertion passes, or throws
 * an exception if it fails.
 *
 * @example
 * ```ts
 * import { assert, isArray } from "@positron/utils";
 *
 * assert([], isArray);
 * // OK
 *
 * assert(1, isArray);
 * // throws AssertException
 * ```
 *
 * @param value - The value to assert.
 *
 * @param predicate - The type-guard function to test the given `value` type.
 *
 * @param message - The message to throw if the assertion fails.
 *
 * @returns The passed `value`.
 *
 * @throws {@link AssertException} If `predicate(value)` returns `false`.
 *
 * @public
 */
export function assert<TValue, TExpected extends TValue>(
  value: TValue,
  predicate: TypeGuard<TValue, TExpected>,
  message?: AssertMessage<TValue>,
): TExpected;

/**
 * The {@link (assert:2)} function asserts whether the passed `value` satisfies
 * the specified `predicate`. Returns the `value` if the assertion passes, or
 * throws an exception if it fails.
 *
 * @example
 * ```ts
 * import { assert } from "@positron/utils";
 *
 * assert([], value => value.length === 0);
 * // OK
 *
 * assert([], value => value.length !== 0);
 * // throws
 * ```
 *
 * @param value - The value to assert.
 *
 * @param predicate - The predicate function to test the given `value`.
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
export function assert<TValue>(
  value: TValue,
  predicate: (actual: TValue) => boolean,
  message?: AssertMessage<TValue>,
): TValue;

export function assert(
  value: unknown,
  predicate: (actual: unknown) => boolean,
  message: AssertMessage = ASSERT_MESSAGE,
): unknown {
  return predicate(value)
    ? value
    : never(
        () => toErrorMessage(value, message, ASSERT_MESSAGE),
        AssertException,
      );
}
