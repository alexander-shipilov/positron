import type { GrowthStrategy } from "../growth/growth-strategy";

/**
 * The {@link StreamCacheOptions} interface represents sizing and growth
 * configuration passed to the {@link StreamCache} constructor inside
 * {@link GenericStream}.
 *
 * @public
 */
export interface StreamCacheOptions {
  /**
   * The {@link StreamCacheOptions.growthStrategy} read-only property specifies
   * the step function applied when expanding the cache.
   */
  readonly growthStrategy?: GrowthStrategy;

  /**
   * The {@link StreamCacheOptions.size} read-only property specifies the
   * initial slot count allocated for the cache.
   */
  readonly size?: number;
}
