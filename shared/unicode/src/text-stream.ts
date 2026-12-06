import type { Stream, StreamItem } from "@positron/stream";

/**
 * The {@link TextStream} interface extends {@link Stream} for readers backed
 * by a UTF-16 source string with a current code unit cursor offset.
 *
 * @typeParam TItem - The type of items yielded by this text stream.
 *
  @public
 */
export interface TextStream<TItem extends StreamItem> extends Stream<TItem> {
  /**
   * The {@link TextStream.index} read-only property returns the current
   * zero-based UTF-16 code unit offset in {@link TextStream.source}.
   */
  readonly index: number;

  /**
   * The {@link TextStream.source} read-only property returns the underlying
   * UTF-16 source string being read.
   */
  readonly source: string;
}
