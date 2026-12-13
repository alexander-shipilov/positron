import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamCache} interface represents a FIFO lookahead cache storing
 * fetched, unconsumed {@link StreamItem} values without EOF sentinels.
 *
 * @typeParam TItem - The type of cached stream items.
 *
 * @public
 */
export interface StreamCache<TItem extends StreamItem> {
  /**
   * The {@link StreamCache.size} read-only property returns the number of
   * items currently stored in this cache.
   */
  readonly size: number;

  /**
   * The {@link StreamCache.dequeue} method removes and returns the front item
   * from the cache.
   *
   * @returns The removed front item.
   *
   * @throws `RangeError` If the cache is empty (`size === 0`).
   */
  dequeue(): TItem;

  /**
   * The {@link StreamCache.enqueue} method appends `item` to the back of the
   * cache.
   *
   * @param item - The fetched stream item to store.
   */
  enqueue(item: TItem): void;

  /**
   * The {@link StreamCache.read} method returns the cached item at zero-based
   * `index` from the front of the cache without removing it.
   *
   * @param index - The zero-based offset from the front of the cache.
   *
   * @returns The cached item at `index`.
   *
   * @throws `RangeError` If `index` is out of bounds (`index < 0` or
   * `index >= size`).
   */
  read(index: number): TItem;
}
