import type { ErrorMessage } from "../error/error-message";
import { error } from "../error/error";
import { toErrorLike } from "../error/to-error-like";

import { NeverException } from "./never-exception";

/**
 * The {@link NEVER_MESSAGE} constant represents the default error message
 * thrown by the {@link never} function.
 *
 * @public
 */
export const NEVER_MESSAGE = "Never exception";

/**
 * The {@link never} function throws an exception and therefore returns the
 * `never` type.
 *
 * @example
 * ```ts
 * import { error, never } from "@positron/utils";
 *
 * function assertArray(maybeArray: unknown[] | null): unknown[] {
 *   return Array.isArray(maybeArray) ? maybeArray : never("Array expected");
 * }
 *
 * never(error("Error message"));
 * // throws Error
 *
 * never((arg) => error(`Error message: ${arg}`, TypeError), "foo")
 * // throws TypeError
 * ```
 *
 * @param message - An function to generate error message.
 *
 * @param args - Arguments to pass to the `message()` function.
 *
 * @throws {@link NeverException}
 *
 * @public
 */
export function never<TArgs extends readonly unknown[] = []>(
  message: ErrorMessage<TArgs> = NEVER_MESSAGE,
  ...args: TArgs
): never {
  throw error(toErrorLike(message, ...args), NeverException);
}
