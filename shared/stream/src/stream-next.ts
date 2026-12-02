import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamNext} type represents a function that reads the next
 * item from the source and advances its internal position.
 *
 * @remarks
 * Once the end of the source is reached, subsequent calls to this function
 * should continue returning {@link STREAM_END} without throwing.
 * Implementations do not need to handle backtracking.
 *
 * @typeParam TItem - The type of items yielded by the function.
 *
 * @returns The next item from the source, or {@link STREAM_END} if the end
 * has been reached.
 *
 * @public
 */
export type StreamNext<TItem> = () => StreamItem<TItem>;
