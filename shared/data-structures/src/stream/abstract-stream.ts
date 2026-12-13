import type { Nullish } from "@positron/utils";

import type { StreamItem } from "./stream-item";
import type { StreamOptions } from "./stream-options";
import { GenericStream } from "./generic-stream";

/**
 * The {@link AbstractStream} abstract class provides a subclassable
 * {@link GenericStream} base where subclasses implement
 * {@link AbstractStream.next} to produce stream items.
 *
 * @typeParam TItem - The type of items yielded by this stream.
 *
 * @public
 */
export abstract class AbstractStream<
  TItem extends StreamItem,
> extends GenericStream<TItem> {
  /**
   * The {@link AbstractStream} constructor initializes a new stream bound to
   * its {@link AbstractStream.next} method.
   *
   * @param options - Optional stream configuration including a custom
   * {@link StreamCache}.
   */
  protected constructor(options?: StreamOptions<TItem>) {
    super(() => this.next(), options);
  }

  /**
   * The {@link AbstractStream.next} abstract method reads the next item from
   * the underlying source and advances its internal position.
   *
   * @returns The next item from the source, or `null` if the end has been
   * reached.
   */
  protected abstract next(): Nullish<TItem>;
}
