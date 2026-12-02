import type { NonOptional } from "@positron/types";

/**
 * The {@link isNonOptional} type-guard function determines whether the passed
 * `maybeNonOptional` is {@link @positron/types#NonOptional}.
 *
 * @param maybeNonOptional - The value to be tested for being
 * {@link @positron/types#NonOptional}.
 *
 * @returns The boolean value `true` if the given `maybeNonOptional` is
 * {@link @positron/types#NonOptional}. Otherwise, `false`.
 *
 * @public
 */
export function isNonOptional<TValue>(
  maybeNonOptional: TValue,
): maybeNonOptional is NonOptional<TValue> {
  return maybeNonOptional !== undefined;
}
