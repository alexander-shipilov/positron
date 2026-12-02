import type { IndexKeyLike } from "@positron/types";

import { toNumber } from "../number/to-number";
import { stringify } from "../string/stringify";

import { isIndexKeyLike } from "./is-index-key-like";
import { isIndexNumber } from "./is-index-number";

/**
 * The {@link isIndexKey} function determines whether the passed `maybeIndexKey`
 * is the valid index key of arrays, as well as of any other
 * indexable types (strings, etc.).
 *
 * @param maybeIndexKey - The value to be checked.
 *
 * @returns The boolean value `true` if the given `maybeIndexKey` is an
 * {@link @positron/types#IndexKeyLike}. Otherwise, `false`.
 *
 * @public
 */
export function isIndexKey(
  maybeIndexKey: PropertyKey,
): maybeIndexKey is IndexKeyLike {
  if (isIndexKeyLike(maybeIndexKey)) {
    const maybeIndexNumber = toNumber(maybeIndexKey);

    return (
      isIndexNumber(maybeIndexNumber) &&
      stringify(maybeIndexNumber) === stringify(maybeIndexKey)
    );
  }

  return false;
}
