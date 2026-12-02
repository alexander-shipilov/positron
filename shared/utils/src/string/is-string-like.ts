import type { StringLike } from "@positron/types";

import { typeOf } from "../type/type-of";
import { Types } from "../type/types";

/**
 * The {@link isStringLike} type-guard function determines whether the passed
 * `maybeStringLike` is a {@link @positron/types#StringLike} value.
 *
 * @param maybeStringLike - The value to be checked.
 *
 * @returns The boolean value `true` if `maybeStringLike` is a
 * {@link @positron/types#StringLike} value; otherwise, `false`.
 *
 * @public
 */
export function isStringLike(
  maybeStringLike: unknown,
): maybeStringLike is StringLike {
  const maybeStringLikeType = typeOf(maybeStringLike);

  return (
    maybeStringLikeType === Types.Bigint ||
    maybeStringLikeType === Types.Boolean ||
    maybeStringLikeType === Types.Null ||
    maybeStringLikeType === Types.Number ||
    maybeStringLikeType === Types.String ||
    maybeStringLikeType === Types.Undefined
  );
}
