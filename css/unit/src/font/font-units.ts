import { GenericUnitMatcher } from "../generic-unit-matcher";
import { LocalFontUnits } from "../local-font/local-font-units";
import { RootFontUnits } from "../root-font/root-font-units";

import type { FontUnit } from "./font-unit";

/**
 * The {@link FontUnits} constant represents a dictionary that
 * stores the font-relative units.
 *
 * @internal
 */
export const FontUnits = new GenericUnitMatcher<FontUnit>([
  ...LocalFontUnits,
  ...RootFontUnits,
]);
