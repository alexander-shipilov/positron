import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { TimeUnit } from "./time-unit";

/**
 * The {@link TimeUnits} constant represents a dictionary that stores the
 * `<time>` units.
 *
 * @internal
 */
export const TimeUnits = new GenericUnitMatcher<TimeUnit>([
  UNIT.Ms, //
  UNIT.S,
]);
