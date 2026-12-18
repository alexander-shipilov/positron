import type { Stream } from "./stream";
import type { StreamItem } from "./stream-item";

/**
 * The {@link TestStreamFactory} type represents a factory function used by
 * {@link testStream} to instantiate a {@link Stream} seeded with non-terminal
 * `items` and terminated by `end`.
 *
 * @typeParam TItem - The type of items yielded by the stream under test.
 *
 * @typeParam TEnd - The subtype of `TItem` representing the terminal end item.
 *
 * @param items - The ordered sequence of non-terminal items.
 *
 * @param end - The terminal end item yielded once `items` are exhausted.
 *
 * @returns A fresh {@link Stream} instance initialized with `items` and `end`.
 *
 * @public
 */
export type TestStreamFactory<
  TItem extends StreamItem,
  TEnd extends TItem = TItem,
> = (items: readonly TItem[], end: TEnd) => Stream<TItem, TEnd>;
