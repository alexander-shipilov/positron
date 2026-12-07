import type { HzUnit } from "./hz-unit";
import type { KhzUnit } from "./khz-unit";

/**
 * The {@link FrequencyUnit} type represents the `<frequency>` units.
 *
 * @remarks
 * The `<frequency>` unit represents the number of occurrences per time
 * interval.
 *
 * All `<frequency>` units are compatible, and {@link HzUnit} is their
 * canonical unit.
 *
 * @public
 */
export type FrequencyUnit = HzUnit | KhzUnit;
