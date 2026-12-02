import type { StreamEnd } from "./stream-end";

/**
 * The {@link StreamItem} type represents a stream item of type `TItem`
 * or the {@link STREAM_END} marker indicating the end of the stream.
 *
 * @public
 */
export type StreamItem<TItem> = StreamEnd | TItem;
