import type { CssLocalFontUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link LocalFontUnits} constant represents a dictionary
 * that stores the local font-relative units.
 *
 * @internal
 */
export const LocalFontUnits = new GenericUnitMatcher<CssLocalFontUnit>([
  UNIT.Cap, //
  UNIT.Ch,
  UNIT.Em,
  UNIT.Ex,
  UNIT.Ic,
  UNIT.Lh,
]);
