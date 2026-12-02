import type { NullLike } from "@positron/types";

/**
 * The {@link isNullLike} type-guard function determines whether the
 * passed `maybeNullLike` is a {@link @positron/types#NullLike}.
 *
 * @param maybeNullLike - The value to be tested for being a
 * {@link @positron/types#NullLike}.
 *
 * @returns The boolean value `true` if the given `maybeNullLike` is a
 * {@link @positron/types#NullLike}. Otherwise, `false`.
 *
 * @public
 */
export function isNullLike(maybeNullLike: unknown): maybeNullLike is NullLike {
  return maybeNullLike == null;
}
