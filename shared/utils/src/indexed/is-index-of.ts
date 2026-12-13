import type { Indexed } from "./indexed";
import { isIndexNumber } from "./is-index-number";

/**
 * The {@link isIndexKeyOf} function returns determines whether the specified
 * {@link Indexed} object contains the provided number `maybeIndexOf` among its
 * indices.
 *
 * @param maybeIndexOf - The number index to check.
 *
 * @param indexed - The indexed object to check index presence for.
 *
 * @returns `true` if the given `maybeIndexOf` is an index of the
 * given `indexed`; `false` otherwise.
 *
 * @public
 */
export function isIndexOf(maybeIndexOf: number, indexed: Indexed): boolean {
  return isIndexNumber(maybeIndexOf) && maybeIndexOf < indexed.length;
}
