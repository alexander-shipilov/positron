import type { Nullish } from "@positron/utils";

import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamLike} interface represents a sequential reader that
 * consumes items one by one from an underlying data source.
 *
 * @remarks
 * Stream items must conform to {@link StreamItem} (any non-nullable value,
 * i.e. any value other than `null` or `undefined`), as nullable values are
 * reserved as sentinel signals:
 *
 * - `null` represents the end of the stream (EOF).
 *
 * - `undefined` represents a non-existent item.
 *
 * @typeParam TItem - The type of items yielded by this stream-like object.
 *
 * @public
 */
export interface StreamLike<TItem extends StreamItem> {
  /**
   * The {@link StreamLike.count} read-only property returns the count of the
   * consumed items.
   */
  readonly count: number;

  /**
   * The {@link StreamLike.consume} method reads the item at the current
   * cursor position and advances the cursor to the next item.
   *
   * @returns The next item in the stream, or `null` if the end
   * of the stream has been reached.
   */
  consume(): Nullish<TItem>;
}
