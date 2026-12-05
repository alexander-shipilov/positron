import type { Nullable, Nullish } from "@positron/utils";

import type { Stream } from "./stream";
import type { StreamEntry } from "./stream-entry";
import type { StreamItem } from "./stream-item";
import type { StreamNext } from "./stream-next";
import { StreamIterator } from "./stream-iterator";

const read = Symbol("read");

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
   * The `#index` property stores the zero-based index of the last consumed
   * item.
   */
  #index: number = -1;

  /**
   * The `#next` read-only property holds the underlying source reader
   * function.
   */
  readonly #next: StreamNext<TItem>;

  /**
   * {@inheritDoc Stream.index}
   */
  public get index(): number {
    return this.#index;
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
   * {@inheritDoc Stream.consume}
   */
  public consume(): Nullish<TItem> {
    let item: Nullish<TItem> = null;

    if (this.#consumed !== null) {
      const cache = this.#cache;

      this.#index += 1;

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
  public lookahead(count: number = 1): Nullish<TItem>[] {
    if (count >= 1) {
      if (this.#consumed !== null) {
        this[read](count);

        // Return a shallow copy to prevent external mutation of the cache.
        return this.#cache.slice(0, count);
      }

      return [null];
    }

    return [];
  }

  /**
   * {@inheritDoc Stream.peek}
   */
  public peek(nth: number = 0): Nullable<TItem> {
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
   * {@inheritDoc Stream.reconsume}
   */
  public reconsume(): void {
    if (this.#consumed != undefined) {
      this.#index -= 1;
      this.#cache.unshift(this.#consumed);
      this.#consumed = undefined;
    }
  }

  /**
   * The `GenericStream[Symbol.iterator]` method returns a
   * {@link StreamIterator} yielding `[item, index]` entries from this stream.
   *
   * @returns A {@link StreamIterator} for this stream.
   */
  public [Symbol.iterator](): Iterator<StreamEntry<TItem>, StreamEntry<null>> {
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
