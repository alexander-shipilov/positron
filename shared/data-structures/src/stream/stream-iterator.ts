import type { StreamEntry } from "./stream-entry";
import type { StreamItem } from "./stream-item";
import type { StreamLike } from "./stream-like";

/**
 * The {@link StreamIterator} class implements the `Iterator` protocol over a
 * {@link StreamLike}, yielding `[item, index]` {@link StreamEntry} tuples
 * and completing with the terminal end entry.
 *
 * @typeParam TItem - The type of items yielded by the underlying stream.
 *
 * @typeParam TEnd - The subtype of `TItem` representing the terminal end item.
 *
 * @public
 */
export class StreamIterator<
  TItem extends StreamItem,
  TEnd extends TItem = TItem,
> implements Iterator<StreamEntry<TItem>, StreamEntry<TEnd>> {
  readonly #stream: StreamLike<TItem, TEnd>;

  /**
   * The {@link StreamIterator} constructor creates an iterator bound to
   * `stream`.
   *
   * @param stream - The {@link StreamLike} instance to iterate over.
   */
  public constructor(stream: StreamLike<TItem, TEnd>) {
    this.#stream = stream;
  }

  /**
   * The {@link StreamIterator.next} method reads the next item from the stream
   * and returns an `IteratorResult` carrying `[item, index]`.
   *
   * @returns An `IteratorResult` with `done: false` for non-terminal items or
   * `done: true` for the terminal item.
   */
  public next(): IteratorResult<StreamEntry<TItem>, StreamEntry<TEnd>> {
    const stream = this.#stream;
    const value = stream.read();
    const index = stream.size - 1;

    return stream.isEnd(value)
      ? { done: true, value: [value, index] }
      : { done: false, value: [value, index] };
  }
}
