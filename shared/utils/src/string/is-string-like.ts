import { TYPE } from "../type/type";
import { typeOf } from "../type/type-of";

import type { StringLike } from "./string-like";

/**
 * The {@link isStringLike} type-guard function determines whether the passed
 * `maybeStringLike` is a {@link StringLike} value.
 *
 * @param maybeStringLike - The value to be checked.
 *
 * @returns The boolean value `true` if `maybeStringLike` is a
 * {@link StringLike} value; otherwise, `false`.
 *
 * @public
 */
export function isStringLike(
  maybeStringLike: unknown,
): maybeStringLike is StringLike {
  const maybeStringLikeType = typeOf(maybeStringLike);

  return (
    maybeStringLikeType === TYPE.Bigint ||
    maybeStringLikeType === TYPE.Boolean ||
    maybeStringLikeType === TYPE.Null ||
    maybeStringLikeType === TYPE.Number ||
    maybeStringLikeType === TYPE.String ||
    maybeStringLikeType === TYPE.Undefined
  );
}
