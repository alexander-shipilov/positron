import type { CssFontUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";

import { LocalFontUnits } from "./local-font-units";
import { RootFontUnits } from "./root-font-units";

/**
 * The {@link FontUnits} constant represents a dictionary that
 * stores the font-relative units.
 *
 * @internal
 */
export const FontUnits = new GenericUnitMatcher<CssFontUnit>([
  ...LocalFontUnits,
  ...RootFontUnits,
]);
