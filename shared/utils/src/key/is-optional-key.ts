import type { IsAnyLike } from "../any/is-any-like";
import type { EmptyObject } from "../object/empty-object";

import type { KeyOf } from "./key-of";

/**
 * The {@link IsOptionalKey} type construct a boolean literal type which equals
 * to the `true` if the passed `TKey` is an optional key of `TTarget`.
 *
 * @typeParam TTarget - The type to check.
 *
 * @typeParam TKey - The key to check.
 *
 * @public
 */
export type IsOptionalKey<TTarget, TKey extends KeyOf<TTarget>> =
  IsAnyLike<TTarget> extends true
    ? true
    : EmptyObject extends Pick<TTarget, TKey>
      ? true
      : false;
