import type { Stream } from "./stream";
import type { StreamItem } from "./stream-item";
import type { StreamNext } from "./stream-next";
import { STREAM_END } from "./stream-end";

const NONE = Symbol("none");

type None = typeof NONE;

/**
 * The {@link GenericStream} class implements the {@link Stream} interface
 * using a single-item pushback buffer for backtracking.
 *
 * @remarks
 * Callers only need to provide a {@link StreamNext} reader function for
 * forward sequential reading. Single-item backtracking via
 * {@link GenericStream.reconsume} is handled entirely by this class.
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @public
 */
export class GenericStream<TItem> implements Stream<TItem> {
  /**
   * The `#cache` read-only property contains cached items.
   */
  readonly #cache: StreamItem<TItem>[] = [];

  /**
   * The `#consumed` property holds the most recently consumed item
   * or {@link STREAM_END}.
   */
  #consumed: None | StreamItem<TItem> = NONE;

  /**
   * The `#next` read-only property holds the underlying source reader
   * function.
   */
  readonly #next: StreamNext<TItem>;

  /**
   * The {@link GenericStream} constructor creates a new {@link GenericStream}
   * backed by the given `next` reader function.
   *
   * @param next - The function to read the next item from the source.
   */
  public constructor(next: StreamNext<TItem>) {
    this.#next = next;
  }

  /**
   * {@inheritDoc Stream.consume}
   */
  public consume(): StreamItem<TItem> {
    let item: StreamItem<TItem> = STREAM_END;

    if (this.#consumed !== STREAM_END) {
      const cache = this.#cache;

      if (cache.length === 0) {
        item = this.#consumed = this.#next();
      } else {
        item = this.#consumed = cache[0];
        cache.shift();
      }
    }

    return item;
  }

  /**
   * {@inheritDoc Stream.lookahead}
   */
  public lookahead(count: number = 1): StreamItem<TItem>[] {
    let items: StreamItem<TItem>[];

    if (!(count >= 1)) {
      items = [];
    } else if (this.#consumed === STREAM_END) {
      items = [STREAM_END];
    } else {
      const cache = this.#cache;
      let last = cache.length === 0 ? NONE : cache[cache.length - 1];

      while (cache.length <= count - 1 && last !== STREAM_END) {
        last = this.#next();
        cache.push(last);
      }

      // Return a shallow copy to prevent external mutation of the cache.
      items = cache.slice(0, count);
    }

    return items;
  }

  /**
   * {@inheritDoc Stream.peek}
   */
  public peek(): StreamItem<TItem> {
    let item: StreamItem<TItem> = STREAM_END;

    if (this.#consumed !== STREAM_END) {
      const cache = this.#cache;

      if (cache.length === 0) {
        item = this.#next();
        cache.push(item);
      } else {
        item = cache[0];
      }
    }

    return item;
  }

  /**
   * {@inheritDoc Stream.reconsume}
   */
  public reconsume(): void {
    const consumed = this.#consumed;

    if (consumed !== NONE && consumed !== STREAM_END) {
      this.#cache.unshift(consumed);
      this.#consumed = NONE;
    }
  }
}
