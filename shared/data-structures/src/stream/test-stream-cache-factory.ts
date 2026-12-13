import type { StreamCache } from "./stream-cache";
import type { StreamItem } from "./stream-item";

/**
 * The {@link TestStreamCacheFactory} type represents a factory function used
 * by {@link testStreamCache} to instantiate an empty {@link StreamCache}
 * implementation.
 *
 * @typeParam TItem - The type of cached stream items under test.
 *
 * @returns A fresh, empty {@link StreamCache} instance.
 *
 * @public
 */
export type TestStreamCacheFactory<TItem extends StreamItem> =
  () => StreamCache<TItem>;
