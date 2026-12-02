import type { IndexKeyLike } from "@positron/types";

import { typeOf } from "../type/type-of";
import { Types } from "../type/types";

/**
 * The {@link isIndexKeyLike} function determines whether the passed
 * `maybeIndexKeyLike` is an {@link @positron/types#IndexKeyLike}.
 *
 * @param maybeIndexKeyLike - The value to be checked.
 *
 * @returns The boolean value `true` if the given `maybeIndexKeyLike` is an
 * {@link @positron/types#IndexKeyLike}. Otherwise, `false`.
 *
 * @public
 */
export function isIndexKeyLike(
  maybeIndexKeyLike: unknown,
): maybeIndexKeyLike is IndexKeyLike {
  const maybeIndexLikeType = typeOf(maybeIndexKeyLike);

  return (
    maybeIndexLikeType === Types.Number || //
    maybeIndexLikeType === Types.String
  );
}
