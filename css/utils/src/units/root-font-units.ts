import type { CssRootFontUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link RootFontUnits} constant represents a dictionary
 * that stores the root font-relative units.
 *
 * @internal
 */
export const RootFontUnits = new GenericUnitMatcher<CssRootFontUnit>([
  UNIT.Rcap, //
  UNIT.Rch,
  UNIT.Rem,
  UNIT.Rex,
  UNIT.Ric,
  UNIT.Rlh,
]);
