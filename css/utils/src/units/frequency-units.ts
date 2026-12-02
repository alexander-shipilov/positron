import type { CssFrequencyUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link FrequencyUnits} constant represents a dictionary that stores
 * the `<frequency>` units.
 *
 * @internal
 */
export const FrequencyUnits = new GenericUnitMatcher<CssFrequencyUnit>([
  UNIT.Hz, //
  UNIT.Khz,
]);
