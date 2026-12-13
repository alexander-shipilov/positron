import { isSafeIntegerNumber } from "../number/is-safe-integer-number";

/**
 * The {@link isIndexedLength} type-guard function determines whether the
 * passed `maybeLength` is a valid length of indexed collections.
 *
 * @param maybeLength - The value to be checked.
 *
 * @returns `true` if `maybeLength` is a valid length; otherwise, `false`.
 *
 * @public
 */
export function isIndexedLength(maybeLength: unknown): maybeLength is number {
  return isSafeIntegerNumber(maybeLength) && maybeLength >= 0;
}
