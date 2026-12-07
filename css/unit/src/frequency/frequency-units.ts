import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { FrequencyUnit } from "./frequency-unit";

/**
 * The {@link FrequencyUnits} constant represents a dictionary that stores
 * the `<frequency>` units.
 *
 * @internal
 */
export const FrequencyUnits = new GenericUnitMatcher<FrequencyUnit>([
  UNIT.Hz, //
  UNIT.Khz,
]);
