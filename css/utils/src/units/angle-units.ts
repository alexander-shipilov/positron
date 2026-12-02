import type { CssAngleUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link AngleUnits} constant represents a dictionary that stores the
 * `<angle>` units.
 *
 * @internal
 */
export const AngleUnits = new GenericUnitMatcher<CssAngleUnit>([
  UNIT.Deg, //
  UNIT.Grad,
  UNIT.Rad,
  UNIT.Turn,
]);
