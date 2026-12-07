import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { AngleUnit } from "./angle-unit";

/**
 * The {@link AngleUnits} constant represents a dictionary that stores the
 * `<angle>` units.
 *
 * @internal
 */
export const AngleUnits = new GenericUnitMatcher<AngleUnit>([
  UNIT.Deg, //
  UNIT.Grad,
  UNIT.Rad,
  UNIT.Turn,
]);
