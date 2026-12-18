import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamEntry} type represents a `[item, index]` tuple yielded
 * when iterating over a {@link Stream}, where `index` is zero-based.
 *
 * @typeParam TItem - The type of items yielded by the stream.
 *
 * @public
 */
export type StreamEntry<TItem extends StreamItem> = [TItem, number];
