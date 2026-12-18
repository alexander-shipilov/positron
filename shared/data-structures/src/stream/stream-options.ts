import type { StreamCacheClass } from "./stream-cache-class";
import type { StreamCacheOptions } from "./stream-cache-options";
import type { StreamItem } from "./stream-item";

/**
 * The {@link StreamOptions} interface represents optional configuration for
 * {@link AbstractStream} and {@link GenericStream}.
 *
 * @typeParam TItem - The type of items yielded by the stream.
 *
 * @public
 */
export interface StreamOptions<TItem extends StreamItem> {
  /**
   * The {@link StreamOptions.Cache} read-only property specifies the
   * {@link StreamCache} constructor instantiated privately by the stream.
   * Defaults to {@link ArrayRingBuffer}.
   */
  readonly Cache?: StreamCacheClass<TItem>;

  /**
   * The {@link StreamOptions.cache} read-only property specifies sizing and
   * growth options passed to {@link StreamOptions.Cache}.
   */
  readonly cache?: StreamCacheOptions;
}
