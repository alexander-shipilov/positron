import { AbsoluteLengthUnits } from "../absolute-length/absolute-length-units";
import { AngleUnits } from "../angle/angle-units";
import { FrequencyUnits } from "../frequency/frequency-units";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { ResolutionUnits } from "../resolution/resolution-units";
import { TimeUnits } from "../time/time-units";

import type { CompatibleUnit } from "./compatible-unit";

/**
 * The {@link CompatibleUnits} constant represents a dictionary that stores
 * the compatible units.
 *
 * @internal
 */
export const CompatibleUnits = new GenericUnitMatcher<CompatibleUnit>([
  ...AbsoluteLengthUnits,
  ...AngleUnits,
  ...FrequencyUnits,
  ...ResolutionUnits,
  ...TimeUnits,
]);
