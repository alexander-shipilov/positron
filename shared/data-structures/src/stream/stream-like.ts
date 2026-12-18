import type { TypeGuard } from "@positron/utils";

import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamLike} interface represents a sequential reader that reads
 * items one by one from an underlying source until an item satisfies
 * {@link StreamLike.isEnd}.
 *
 * @typeParam TItem - The type of items yielded by this stream-like object.
 *
 * @typeParam TEnd - The subtype of `TItem` representing the terminal end item.
 *
 * @public
 */
export interface StreamLike<
  TItem extends StreamItem,
  TEnd extends TItem = TItem,
> {
  /**
   * The {@link StreamLike.isEnd} read-only property returns the type-guard
   * function identifying the terminal end item of the stream.
   */
  readonly isEnd: TypeGuard<TItem, TEnd>;

  /**
   * The {@link StreamLike.size} read-only property returns the total number of
   * items returned by {@link StreamLike.read}, counting the first terminal end
   * item once. Subsequent reads after the end return that terminal item
   * without incrementing {@link StreamLike.size}.
   */
  readonly size: number;

  /**
   * The {@link StreamLike.read} method returns the next item in the stream and
   * advances the cursor unless the terminal item has already been read.
   *
   * @returns The next item in the stream, or the terminal item at the end.
   */
  read(): TItem;
}
