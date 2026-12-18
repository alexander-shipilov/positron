import type { StreamItem } from "./stream-item";

/**
 * The {@link TestStreamItemsFactory} type represents a factory function that
 * generates an array of `count` distinct non-terminal {@link StreamItem}
 * elements for {@link testStream}.
 *
 * @typeParam TItem - The type of items yielded by the stream under test.
 *
 * @param count - The number of distinct items to generate.
 *
 * @returns An array of `count` distinct `TItem` values.
 *
 * @public
 */
export type TestStreamItemsFactory<TItem extends StreamItem> = (
  count: number,
) => TItem[];
