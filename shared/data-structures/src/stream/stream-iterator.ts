import type { StreamEntry } from "./stream-entry";
import type { StreamItem } from "./stream-item";
import type { StreamLike } from "./stream-like";

/**
 * The {@link StreamIterator} class implements the `Iterator` protocol over a
 * {@link StreamLike}, yielding `[item, index]` {@link StreamEntry} tuples
 * until the stream reaches `null`.
 *
 * @typeParam TItem - The type of items yielded by the underlying stream.
 *
 * @public
 */
export class StreamIterator<TItem extends StreamItem> //
  implements Iterator<StreamEntry<TItem>, null>
{
  readonly #stream: StreamLike<TItem>;

  /**
   * The {@link StreamIterator} constructor creates an iterator bound to the
   * given `stream`.
   *
   * @param stream - The {@link StreamLike} instance to iterate over.
   */
  public constructor(stream: StreamLike<TItem>) {
    this.#stream = stream;
  }

  /**
   * The {@link StreamIterator.next} method consumes the next item from the
   * stream and returns an `IteratorResult` containing `[item, index]`.
   *
   * @returns An `IteratorResult` with `done: false` for stream items or
   * `done: true` with `null` at the end of the stream.
   */
  public next(): IteratorResult<StreamEntry<TItem>, null> {
    const item = this.#stream.consume();

    return item === null
      ? { done: true, value: null }
      : { done: false, value: [item, this.#stream.count - 1] };
  }
}
