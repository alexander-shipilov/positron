import { isFunction } from "../function/is-function";

import type { ErrorLike } from "./error-like";
import type { ErrorMessage } from "./error-message";

/**
 * The {@link toErrorLike} function converts the passed `message` to
 * an {@link ErrorLike} value.
 *
 * @typeParam TArgs - The tuple of argument types passed to `message`.
 *
 * @param message - An error message or a function to generate it.
 *
 * @param args - Arguments to pass to `message()`.
 *
 * @returns A string, `Error` instance, or `undefined`.
 *
 * @public
 */
export function toErrorLike<TArgs extends readonly unknown[] = []>(
  message: ErrorMessage<TArgs>,
  ...args: TArgs
): ErrorLike {
  return isFunction(message) ? message(...args) : message;
}
