import type { AngleUnitType } from "../angle/angle-unit-type";
import type { FlexUnitType } from "../flex/flex-unit-type";
import type { FrequencyUnitType } from "../frequency/frequency-unit-type";
import type { LengthUnitType } from "../length/length-unit-type";
import type { ResolutionUnitType } from "../resolution/resolution-unit-type";
import type { TimeUnitType } from "../time/time-unit-type";

/**
 * The {@link UnitType} type represents a union of all supported CSS unit
 * category names.
 *
 * @public
 */
export type UnitType =
  | AngleUnitType
  | FlexUnitType
  | FrequencyUnitType
  | LengthUnitType
  | ResolutionUnitType
  | TimeUnitType;
