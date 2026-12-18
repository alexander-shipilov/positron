import type { StreamEntry } from "./stream-entry";
import type { StreamItem } from "./stream-item";
import type { StreamLike } from "./stream-like";

/**
 * The {@link Stream} interface represents a sequential reader with cached,
 * non-destructive multi-item lookahead and `Iterable` support.
 *
 * @remarks
 * Items fetched during {@link Stream.lookahead} are buffered so subsequent
 * {@link Stream.lookahead} and {@link StreamLike.read} calls do not re-read
 * them from the underlying source.
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @typeParam TEnd - The subtype of `TItem` representing the terminal end item.
 *
 * @public
 */
export interface Stream<TItem extends StreamItem, TEnd extends TItem = TItem>
  extends
    Iterable<StreamEntry<TItem>, StreamEntry<TEnd>>,
    StreamLike<TItem, TEnd> {
  /**
   * The {@link Stream.lookahead} method returns the unread item at zero-based
   * offset `nth` from the current cursor position without advancing the cursor.
   *
   * @param nth - The zero-based unsigned integer lookahead offset. Defaults
   * to `0`.
   *
   * @returns The unread item at offset `nth`, or the terminal item if the end
   * of the stream occurs at or before `nth`.
   *
   * @throws `RangeError` If `nth` is not an unsigned 32-bit integer.
   */
  lookahead(nth?: number): TItem;
}
