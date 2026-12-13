import type { StreamItem } from "./stream-item";

/**
 * The {@link TestStreamCacheItemsFactory} type represents a factory function
 * that generates an array of `count` distinct {@link StreamItem} elements for
 * {@link testStreamCache}.
 *
 * @typeParam TItem - The type of cached stream items under test.
 *
 * @param count - The number of distinct items to generate.
 *
 * @returns An array of `count` distinct `TItem` elements.
 *
 * @public
 */
export type TestStreamCacheItemsFactory<TItem extends StreamItem> = (
  count: number,
) => TItem[];
