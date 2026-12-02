import type { Stream } from "./stream";
import type { StreamItem } from "./stream-item";

/**
 * The {@link TestStreamFactory} type represents a factory function that
 * creates a fresh {@link Stream} instance initialized with the given items.
 *
 * @typeParam TItem - The type of items yielded by the created stream.
 *
 * @param items - The ordered items to populate the stream with.
 *
 * @returns A new {@link Stream} instance yielding `items`.
 *
 * @public
 */
export type TestStreamFactory = <TItem extends StreamItem>(
  items: readonly TItem[],
) => Stream<TItem>;
