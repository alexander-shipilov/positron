import type { AngleUnit } from "../angle/angle-unit";
import type { FlexUnit } from "../flex/flex-unit";
import type { FrequencyUnit } from "../frequency/frequency-unit";
import type { LengthUnit } from "../length/length-unit";
import type { ResolutionUnit } from "../resolution/resolution-unit";
import type { TimeUnit } from "../time/time-unit";

/**
 * The {@link Unit} type represents the identifiers of the supported CSS
 * units.
 *
 * @public
 */
export type Unit =
  AngleUnit | FlexUnit | FrequencyUnit | LengthUnit | ResolutionUnit | TimeUnit;
