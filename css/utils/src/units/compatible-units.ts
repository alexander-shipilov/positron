import type { CssCompatibleUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";

import { AbsoluteLengthUnits } from "./absolute-length-units";
import { AngleUnits } from "./angle-units";
import { FrequencyUnits } from "./frequency-units";
import { ResolutionUnits } from "./resolution-units";
import { TimeUnits } from "./time-units";

/**
 * The {@link CompatibleUnits} constant represents a dictionary that stores
 * the compatible units.
 *
 * @internal
 */
export const CompatibleUnits = new GenericUnitMatcher<CssCompatibleUnit>([
  ...AbsoluteLengthUnits,
  ...AngleUnits,
  ...FrequencyUnits,
  ...ResolutionUnits,
  ...TimeUnits,
]);
