import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { LocalFontUnit } from "./local-font-unit";

/**
 * The {@link LocalFontUnits} constant represents a dictionary
 * that stores the local font-relative units.
 *
 * @internal
 */
export const LocalFontUnits = new GenericUnitMatcher<LocalFontUnit>([
  UNIT.Cap, //
  UNIT.Ch,
  UNIT.Em,
  UNIT.Ex,
  UNIT.Ic,
  UNIT.Lh,
]);
