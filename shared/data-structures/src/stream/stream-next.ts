import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamNext} type represents a function that reads the next item
 * from a sequential source and advances its position.
 *
 * @typeParam TItem - The type of items yielded by the source.
 *
 * @public
 */
export type StreamNext<TItem extends StreamItem> = () => TItem;
