import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamEntry} type represents a `[item, index]` tuple yielded
 * when iterating over a {@link Stream}.
 *
 * @typeParam TItem - The type of the stream item.
 *
 * @public
 */
export type StreamEntry<TItem extends StreamItem> = [TItem, number];
