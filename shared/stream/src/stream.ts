import type { Nullable, Nullish } from "@positron/utils";

import type { StreamEntry } from "./stream-entry";
import type { StreamItem } from "./stream-item";

/**
 * The {@link Stream} interface represents a sequential reader that consumes
 * items one by one from an underlying data source, with support for
 * lookahead and single-item backtracking.
 *
 * @remarks
 * Stream items must conform to {@link StreamItem} (any non-nullable value,
 * i.e. any value other than `null` or `undefined`), as nullable values are
 * reserved as sentinel signals:
 *
 * - `null` represents the end of the stream (EOF).
 *
 * - `undefined` represents a non-existent item (e.g., a negative or
 *   non-integer lookahead offset in {@link Stream.peek}).
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @public
 */
export interface Stream<TItem extends StreamItem> //
  extends Iterable<StreamEntry<TItem>, StreamEntry<null>> {
  /**
   * The {@link Stream.index} read-only property returns the zero-based index
   * of the most recently consumed item, `-1` before any item has been
   * consumed, or the total item count once the end of the stream is reached.
   */
  readonly index: number;

  /**
   * The {@link Stream.consume} method reads the item at the current
   * cursor position and advances the cursor to the next item.
   *
   * @returns The next item in the stream, or `null` if the end
   * of the stream has been reached.
   */
  consume(): Nullish<TItem>;

  /**
   * The {@link Stream.lookahead} method returns an array containing
   * the next `count` unconsumed items starting from the current cursor
   * position.
   *
   * @remarks
   * - Reading upcoming items is non-destructive and does not advance or
   *   alter the current cursor position.
   *
   * - If {@link Stream.reconsume} was called right before
   *   {@link Stream.lookahead}, the reconsumed item is treated as unconsumed
   *   and will appear first in the returned array.
   *
   * - If the end of the stream is reached before `count` items are read,
   *   `null` is included as the final item in the returned array.
   *
   * - If the end of the stream has already been reached, `[null]` is
   *   returned for any `count >= 1`.
   *
   * @param count - The number of items to look ahead. Defaults to `1`.
   * Non-integer values are truncated toward zero (e.g., `lookahead(2.5)`
   * reads `2` items).
   *
   * @returns An array of upcoming items, or an empty array if `count` is
   * less than `1` (or `NaN`).
   */
  lookahead(count?: number): Nullish<TItem>[];

  /**
   * The {@link Stream.peek} method returns the unconsumed item at the
   * zero-based offset `nth` from the current cursor position without
   * consuming it.
   *
   * @remarks
   * - Unlike {@link Stream.lookahead}, this method does not allocate an array
   *   and is intended for single-item inspection.
   *
   * - Reading an upcoming item is non-destructive and does not advance or
   *   alter the current cursor position.
   *
   * - If {@link Stream.reconsume} was called right before {@link Stream.peek},
   *   the reconsumed item is treated as unconsumed at offset `0`.
   *
   * - `null` indicates that the end of the stream has been reached at or
   *   before `nth`, whereas `undefined` indicates a non-existent element
   *   (for example, when `nth` is a non-integer index).
   *
   * @param nth - The zero-based integer lookahead offset. Defaults to `0`
   * (the immediate next item).
   *
   * @returns The unconsumed item at offset `nth`, `null` if the end of the
   * stream has been reached, or `undefined` if `nth` does not address a valid
   * integer index.
   */
  peek(nth?: number): Nullable<TItem>;

  /**
   * The {@link Stream.reconsume} method pushes the most recently consumed
   * item back onto the stream, moving the cursor one step backward so that
   * the next call to {@link Stream.consume} returns that same item again.
   *
   * @remarks
   * Only single-item backtracking is supported: multiple consecutive calls
   * without an intervening {@link Stream.consume} are idempotent and behave
   * as a single call. Calling this method before any item has been consumed
   * or after `null` has been consumed is a safe no-op.
   */
  reconsume(): void;
}
