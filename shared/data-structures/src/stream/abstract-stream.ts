import type { Optional, TypeGuard } from "@positron/utils";
import { never } from "@positron/utils";

import { ArrayRingBuffer } from "../array/array-ring-buffer";

import type { Stream } from "./stream";
import type { StreamCache } from "./stream-cache";
import type { StreamEntry } from "./stream-entry";
import type { StreamItem } from "./stream-item";
import type { StreamNext } from "./stream-next";
import type { StreamOptions } from "./stream-options";
import { DEFAULT_STREAM_CACHE_GROWTH_STRATEGY } from "./default-stream-cache-growth-strategy";
import { DEFAULT_STREAM_CACHE_SIZE } from "./default-stream-cache-size";
import { StreamIterator } from "./stream-iterator";

/**
 * The {@link AbstractStream} abstract class implements {@link Stream} over a
 * pluggable {@link StreamCache}, delegating source reads to
 * {@link AbstractStream.next} and end detection to
 * {@link AbstractStream.isEnd}.
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @typeParam TEnd - The subtype of `TItem` representing the terminal end item.
 *
 * @public
 */
export abstract class AbstractStream<
  TItem extends StreamItem,
  TEnd extends TItem = TItem,
> implements Stream<TItem, TEnd> {
  /**
   * {@inheritDoc StreamLike.isEnd}
   */
  public abstract readonly isEnd: TypeGuard<TItem, TEnd>;

  /**
   * The {@link AbstractStream.next} read-only property returns the reader
   * function that fetches the next item from the underlying source.
   */
  protected abstract readonly next: StreamNext<TItem>;

  readonly #cache: StreamCache<TItem>;

  #end: Optional<TEnd> = undefined;

  #size: number = 0;

  /**
   * {@inheritDoc StreamLike.size}
   */
  public get size(): number {
    return this.#size;
  }

  /**
   * The {@link AbstractStream} constructor initializes the lookahead cache
   * from `options`.
   *
   * @param options - Optional stream configuration including a custom
   * {@link StreamCache} constructor and its options.
   */
  protected constructor(options: StreamOptions<TItem> = {}) {
    const Cache = options.Cache ?? ArrayRingBuffer<TItem>;
    const {
      growthStrategy = DEFAULT_STREAM_CACHE_GROWTH_STRATEGY,
      size = DEFAULT_STREAM_CACHE_SIZE,
    } = options.cache ?? {};

    this.#cache = new Cache({ growthStrategy, size });
  }

  /**
   * {@inheritDoc Stream.lookahead}
   */
  public lookahead(nth: number = 0): TItem {
    if (nth === nth >>> 0) {
      const cache = this.#cache;
      let end = this.#end;
      let item: TItem;

      while (cache.size <= nth && end === undefined) {
        item = this.next();
        cache.enqueue(item);

        if (this.isEnd(item)) {
          end = this.#end = item;
        }
      }

      return nth < cache.size ? cache.read(nth) : (end as TEnd);
    }

    return never("Invalid index", RangeError);
  }

  /**
   * {@inheritDoc StreamLike.read}
   */
  public read(): TItem {
    const cache = this.#cache;

    if (cache.size === 0) {
      if (this.#end === undefined) {
        const item = this.next();

        this.#size += 1;

        return this.isEnd(item) ? (this.#end = item) : item;
      }

      return this.#end;
    }

    this.#size += 1;

    return cache.dequeue();
  }

  /**
   * The `AbstractStream[Symbol.iterator]` method returns a
   * {@link StreamIterator} yielding `[item, index]` entries from this stream.
   *
   * @returns A {@link StreamIterator} for this stream.
   */
  public [Symbol.iterator](): Iterator<StreamEntry<TItem>, StreamEntry<TEnd>> {
    return new StreamIterator(this);
  }
}
