import type { CssCanonicalUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link CanonicalUnits} constant represents a dictionary that stores
 * canonical units.
 *
 * @internal
 */
export const CanonicalUnits = new GenericUnitMatcher<CssCanonicalUnit>([
  UNIT.Deg, //
  UNIT.Dppx,
  UNIT.Hz,
  UNIT.Px,
  UNIT.S,
]);
