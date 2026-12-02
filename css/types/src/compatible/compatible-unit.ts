import type { AbsoluteLengthUnit } from "../absolute-length/absolute-length-unit";
import type { AngleUnit } from "../angle/angle-unit";
import type { FrequencyUnit } from "../frequency/frequency-unit";
import type { ResolutionUnit } from "../resolution/resolution-unit";
import type { TimeUnit } from "../time/time-unit";

/**
 * The {@link @positron/css-types#CompatibleUnit} type represents the
 * compatible units — those that can be converted to a single canonical unit.
 *
 * @remarks
 * Each group of compatible units defines which one is the canonical unit
 * used for serialization. See {@link CanonicalUnit}.
 *
 * Compatible units are related to one another by a constant factor. For
 * example, the ratio between `px` and `in` is `96:1`.
 *
 * @public
 */
export type CompatibleUnit =
  AbsoluteLengthUnit | AngleUnit | FrequencyUnit | ResolutionUnit | TimeUnit;
