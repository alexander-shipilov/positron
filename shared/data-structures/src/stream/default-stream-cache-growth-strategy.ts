import type { GrowthStrategy } from "../growth/growth-strategy";
import { exponential } from "../growth/exponential";
import { growth } from "../growth/growth";

/**
 * The {@link DEFAULT_STREAM_CACHE_GROWTH_STRATEGY} read-only variable defines
 * the default growth step function passed to the stream lookahead cache
 * constructor.
 *
 * @internal
 */
export const DEFAULT_STREAM_CACHE_GROWTH_STRATEGY: GrowthStrategy = growth(
  exponential(1.5),
);
