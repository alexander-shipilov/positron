import type { Stream } from "./stream";
import type { StreamItem } from "./stream-item";

/**
 * The {@link TestStreamFactory} type represents a factory function used by
 * {@link testStream} to instantiate a {@link Stream} implementation seeded
 * with the provided `items`.
 *
 * @typeParam TItem - The type of items yielded by the stream under test.
 *
 * @param items - The ordered sequence of items the created stream must yield
 * before returning `null`.
 *
 * @returns A fresh {@link Stream} instance initialized with `items`.
 *
 * @public
 */
export type TestStreamFactory<TItem extends StreamItem> = (
  items: readonly TItem[],
) => Stream<TItem>;
