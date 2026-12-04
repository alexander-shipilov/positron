import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { ResolutionUnit } from "./resolution-unit";

/**
 * The {@link ResolutionUnits} constant represents a dictionary that stores
 * the `<resolution>` units.
 *
 * @internal
 */
export const ResolutionUnits = new GenericUnitMatcher<ResolutionUnit>([
  UNIT.Dpcm, //
  UNIT.Dpi,
  UNIT.Dppx,
  UNIT.X,
]);
