import type { Nullable } from "@positron/utils";

import type { StreamEntry } from "./stream-entry";
import type { StreamItem } from "./stream-item";
import type { StreamLike } from "./stream-like";

/**
 * The {@link Stream} interface represents a sequential reader that consumes
 * items one by one from an underlying data source, with support for
 * multi-item lookahead.
 *
 * @remarks
 * Stream items must conform to {@link StreamItem} (any non-nullable value,
 * i.e. any value other than `null` or `undefined`), as nullable values are
 * reserved as sentinel signals:
 *
 * - `null` represents the end of the stream (EOF).
 *
 * - `undefined` represents a non-existent item (e.g., a negative or
 *   non-integer lookahead offset in {@link Stream.lookahead}).
 *
 * Items fetched from the underlying source during {@link Stream.lookahead}
 * MUST be cached so subsequent {@link Stream.lookahead} and
 * {@link StreamLike.consume} calls do not re-read those items from the
 * underlying source.
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @public
 */
export interface Stream<TItem extends StreamItem> //
  extends Iterable<StreamEntry<TItem>, null>, StreamLike<TItem> {
  /**
   * The {@link Stream.lookahead} method returns the unconsumed item at the
   * zero-based offset `nth` from the current cursor position without
   * consuming it.
   *
   * @remarks
   * - Reading an upcoming item is non-destructive and does not advance or
   *   alter the current cursor position.
   *
   * - A return value of `null` indicates that the end of the stream has been
   *   reached at or before `nth`.
   *
   * - A return value of `undefined` indicates a non-existent element (for
   *   example, when `nth` is a non-integer index).
   *
   * @param nth - The zero-based integer lookahead offset.
   * Defaults to `0` (the immediate next item).
   *
   * @returns The unconsumed item at offset `nth`, `null` if the end of the
   * stream has been reached, or `undefined` if `nth` does not address a valid
   * integer index.
   */
  lookahead(nth?: number): Nullable<TItem>;
}
