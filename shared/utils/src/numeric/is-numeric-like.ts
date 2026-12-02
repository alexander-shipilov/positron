import type { NumericLike } from "@positron/types";

import { typeOf } from "../type/type-of";
import { Types } from "../type/types";

/**
 * The {@link isNumericLike} function determines whether the passed
 * `maybeNumericLike` is a {@link @positron/types#NumericLike}.
 *
 * @param maybeNumericLike - The value to be tested for being a
 * {@link @positron/types#NumericLike}.
 *
 * @returns The boolean value `true` if the given `maybeNumericLike` is a
 * {@link @positron/types#NumericLike}. Otherwise, `false`.
 *
 * @public
 */
export function isNumericLike(
  maybeNumericLike: unknown,
): maybeNumericLike is NumericLike {
  const maybeNumericLikeType = typeOf(maybeNumericLike);

  return (
    maybeNumericLikeType === Types.Boolean ||
    maybeNumericLikeType === Types.Bigint ||
    maybeNumericLikeType === Types.Number ||
    maybeNumericLikeType === Types.String
  );
}
