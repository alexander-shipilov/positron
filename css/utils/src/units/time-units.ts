import type { CssTimeUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link TimeUnits} constant represents a dictionary that stores the
 * `<time>` units.
 *
 * @internal
 */
export const TimeUnits = new GenericUnitMatcher<CssTimeUnit>([
  UNIT.Ms, //
  UNIT.S,
]);
