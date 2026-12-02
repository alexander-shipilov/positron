import type { CssResolutionUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link ResolutionUnits} constant represents a dictionary that stores
 * the `<resolution>` units.
 *
 * @internal
 */
export const ResolutionUnits = new GenericUnitMatcher<CssResolutionUnit>([
  UNIT.Dpcm, //
  UNIT.Dpi,
  UNIT.Dppx,
  UNIT.X,
]);
