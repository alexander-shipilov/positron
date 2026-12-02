import type { StreamItem } from "./stream-item";

/**
 * The {@link Stream} interface represents a sequential reader that consumes
 * items one by one from an underlying data source, with support for
 * single-item backtracking.
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @public
 */
export interface Stream<TItem> {
  /**
   * The {@link Stream.consume} method reads the item at the current
   * cursor position and advances the cursor to the next item.
   *
   * @returns The next item in the stream, or {@link STREAM_END} if the end
   * of the stream has been reached.
   */
  consume(): StreamItem<TItem>;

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
   *   {@link Stream.lookahead}, the reconsumed item is treated as
   *   unconsumed and will appear first in the returned array.
   *
   * - If the end of the stream is reached before `count` items are read,
   *   {@link STREAM_END} is included as the final item in the returned
   *   array.
   *
   * - If the end of the stream has already been reached, `[STREAM_END]` is
   *   returned for any `count >= 1`.
   *
   * @param count - The number of items to look ahead. Defaults to `1`.
   * Non-integer values are truncated toward zero (e.g., `lookahead(2.5)`
   * reads `2` items).
   *
   * @returns An array of upcoming items, or an empty array if `count` is
   * less than `1` (or `NaN`).
   */
  lookahead(count?: number): StreamItem<TItem>[];

  /**
   * The {@link Stream.peek} method returns the immediate next
   * unconsumed item at the current cursor position without consuming it.
   *
   * @remarks
   * - Unlike {@link Stream.lookahead}, this method does not allocate an array
   *   and is intended for single-item inspection.
   *
   * - Reading the next item is non-destructive and does not advance or
   *   alter the current cursor position.
   *
   * - If {@link Stream.reconsume} was called right before {@link Stream.peek},
   *   the reconsumed item is treated as unconsumed and will be returned.
   *
   * @returns The immediate next item in the stream, or {@link STREAM_END}
   * if the end of the stream has been reached.
   */
  peek(): StreamItem<TItem>;

  /**
   * The {@link Stream.reconsume} method pushes the most recently consumed
   * item back onto the stream, moving the cursor one step backward so that
   * the next call to {@link Stream.consume} returns that same item again.
   *
   * @remarks
   * Only single-item backtracking is supported: multiple consecutive calls
   * without an intervening {@link Stream.consume} are idempotent and behave
   * as a single call. Calling this method before any item has been consumed
   * or after {@link STREAM_END} has been consumed is a safe no-op.
   */
  reconsume(): void;
}
