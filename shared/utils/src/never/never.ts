import type { ErrorClass } from "../error/error-class";
import type { ErrorMessage } from "../error/error-message";
import { error } from "../error/error";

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
 * @param message - An error message or a function to generate it.
 *
 * @param ErrorClass - The class to create an instance of error.
 *
 *
 * @throws {@link NeverException}
 *
 * @public
 */
export function never(
  message: ErrorMessage = NEVER_MESSAGE,
  ErrorClass: ErrorClass = NeverException,
): never {
  throw error(message, ErrorClass);
}
