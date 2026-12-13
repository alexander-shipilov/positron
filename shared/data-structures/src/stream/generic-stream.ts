import type { Nullable, Nullish } from "@positron/utils";

import type { GrowthStrategy } from "../growth/growth-strategy";
import { ArrayRingBuffer } from "../array/array-ring-buffer";
import { exponential } from "../growth/exponential";
import { growth } from "../growth/growth";

import type { Stream } from "./stream";
import type { StreamCache } from "./stream-cache";
import type { StreamEntry } from "./stream-entry";
import type { StreamItem } from "./stream-item";
import type { StreamNext } from "./stream-next";
import type { StreamOptions } from "./stream-options";
import { StreamIterator } from "./stream-iterator";

/**
 * The {@link DEFAULT_STREAM_CACHE_SIZE} read-only variable defines the default
 * initial slot count passed to the stream lookahead cache constructor.
 *
 * @internal
 */
const DEFAULT_STREAM_CACHE_SIZE = 16;

/**
 * The {@link DEFAULT_STREAM_CACHE_GROWTH_STRATEGY} read-only variable defines
 * the default growth step function passed to the stream lookahead cache
 * constructor.
 *
 * @internal
 */
const DEFAULT_STREAM_CACHE_GROWTH_STRATEGY: GrowthStrategy = growth(
  exponential(1.5),
);

/**
 * The {@link GenericStream} class implements the {@link Stream} interface
 * using a pluggable {@link StreamCache} for lookahead buffering.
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
  readonly #cache: StreamCache<TItem>;

  #count: number = 0;

  #done: boolean = false;

  readonly #next: StreamNext<TItem>;

  /**
   * {@inheritDoc StreamLike.count}
   */
  public get count(): number {
    return this.#count;
  }

  /**
   * The {@link GenericStream} constructor creates a new {@link GenericStream}
   * backed by the given `next` reader function and optional `options`.
   *
   * @param next - The function to read the next item from the source.
   *
   * @param options - Optional stream configuration including a custom
   * {@link StreamCache} constructor and its options.
   */
  public constructor(
    next: StreamNext<TItem>,
    options: StreamOptions<TItem> = {},
  ) {
    const Cache = options.Cache ?? ArrayRingBuffer<TItem>;
    const cacheOptions = options.cache;

    this.#cache = new Cache({
      growthStrategy:
        cacheOptions?.growthStrategy ?? DEFAULT_STREAM_CACHE_GROWTH_STRATEGY,
      size: cacheOptions?.size ?? DEFAULT_STREAM_CACHE_SIZE,
    });

    this.#next = next;
  }

  /**
   * {@inheritDoc StreamLike.consume}
   */
  public consume(): Nullish<TItem> {
    const cache = this.#cache;

    if (cache.size > 0) {
      this.#count += 1;

      return cache.dequeue();
    }

    if (!this.#done) {
      const item = this.#next();

      if (item !== null) {
        this.#count += 1;

        return item;
      }
    }

    this.#done = true;

    return null;
  }

  /**
   * {@inheritDoc Stream.lookahead}
   */
  public lookahead(nth: number = 0): Nullable<TItem> {
    const cache = this.#cache;
    let item: Nullish<TItem>;

    if (nth !== nth >>> 0) {
      return undefined;
    }

    while (cache.size <= nth && !this.#done) {
      item = this.#next();

      if (item === null) {
        this.#done = true;
      } else {
        cache.enqueue(item);
      }
    }

    return nth < cache.size ? cache.read(nth) : null;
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
}
