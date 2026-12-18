import type { TypeGuard } from "@positron/utils";

import type { StreamItem } from "./stream-item";
import type { StreamNext } from "./stream-next";
import type { StreamOptions } from "./stream-options";
import { AbstractStream } from "./abstract-stream";

/**
 * The {@link GenericStream} class implements {@link Stream} from a
 * {@link StreamNext} reader function and an end type guard.
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @typeParam TEnd - The subtype of `TItem` representing the terminal end item.
 *
 * @public
 */
export class GenericStream<
  TItem extends StreamItem,
  TEnd extends TItem = TItem,
> extends AbstractStream<TItem, TEnd> {
  /**
   * {@inheritDoc StreamLike.isEnd}
   */
  public readonly isEnd: TypeGuard<TItem, TEnd>;

  /**
   * {@inheritDoc AbstractStream.next}
   */
  protected readonly next: StreamNext<TItem>;

  /**
   * The {@link GenericStream} constructor creates a new stream backed by
   * `next`, terminated when `isEnd` returns `true`, and configured with
   * optional `options`.
   *
   * @param next - The function to read the next item from the source.
   *
   * @param isEnd - The type-guard function identifying the terminal end item.
   *
   * @param options - Optional stream configuration including a custom
   * {@link StreamCache} constructor and its options.
   */
  public constructor(
    next: StreamNext<TItem>,
    isEnd: TypeGuard<TItem, TEnd>,
    options: StreamOptions<TItem> = {},
  ) {
    super(options);

    this.next = next;
    this.isEnd = isEnd;
  }
}
