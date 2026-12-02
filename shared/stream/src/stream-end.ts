/**
 * The {@link STREAM_END} symbol represents the end-of-stream sentinel value
 * returned when no more items are available.
 *
 * @public
 */
export const STREAM_END = Symbol("end");

/**
 * The {@link StreamEnd} type represents the unique type of the
 * {@link STREAM_END} sentinel symbol.
 *
 * @public
 */
export type StreamEnd = typeof STREAM_END;
