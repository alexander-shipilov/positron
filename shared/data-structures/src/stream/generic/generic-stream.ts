import type { Nullable, Nullish } from "@positron/utils";

import type { Stream } from "../stream";
import type { StreamEntry } from "../stream-entry";
import type { StreamItem } from "../stream-item";
import type { StreamNext } from "../stream-next";
import { StreamIterator } from "../stream-iterator";

const read = Symbol("read");

/**
 * The {@link GenericStream} class implements the {@link Stream} interface
 * using an internal lookahead buffer.
 *
 * @remarks
 * Callers only need to provide a {@link StreamNext} reader function for
 * forward sequential reading.
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @public
 */
export class GenericStream<TItem extends StreamItem> implements Stream<TItem> {
  /**
   * The `#cache` read-only property contains cached items.
   */
  readonly #cache: Nullish<TItem>[] = [];

  /**
   * The `#consumed` property holds the most recently consumed item
   * or `null` which means EOF reaching.
   */
  #consumed: Nullable<TItem> = undefined;

  /**
   * The `#count` property stores the number of consumed items.
   */
  #count: number = 0;

  /**
   * The `#next` read-only property holds the underlying source reader
   * function.
   */
  readonly #next: StreamNext<TItem>;

  /**
   * {@inheritDoc StreamLike.count}
   */
  public get count(): number {
    return this.#count;
  }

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
   * {@inheritDoc StreamLike.consume}
   */
  public consume(): Nullish<TItem> {
    let item: Nullish<TItem> = null;

    if (this.#consumed !== null) {
      const cache = this.#cache;

      if (cache.length === 0) {
        item = this.#consumed = this.#next();
      } else {
        item = this.#consumed = cache[0];
        cache.shift();
      }

      if (item !== null) {
        this.#count += 1;
      }
    }

    return item;
  }

  /**
   * {@inheritDoc Stream.lookahead}
   */
  public lookahead(nth: number = 0): Nullable<TItem> {
    if (nth >= 0) {
      if (this.#consumed !== null) {
        this[read](nth + 1);

        return nth < this.#cache.length ? this.#cache[nth] : null;
      }

      return null;
    }

    return undefined;
  }

  /**
   * The `GenericStream[Symbol.iterator]` method returns a
   * {@link StreamIterator} yielding `[item, index]` entries from this stream.
   *
   * @returns A {@link StreamIterator} for this stream.
   */
  public [Symbol.iterator](): Iterator<StreamEntry<TItem>, null> {
    return new StreamIterator(this);
  }

  /**
   * Reads next `count` items.
   */
  private [read](count: number): void {
    const cache = this.#cache;
    let { length } = cache;

    while (length + 1 <= count && cache[length - 1] !== null) {
      length = cache.push(this.#next());
    }
  }
}
