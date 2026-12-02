import type { CssUnit, CssUnitMatcher } from "./@x/css-types";
import { GenericUnitMatcher } from "./generic-unit-matcher";
import { UNIT } from "./unit";

/**
 * @internal
 */
export const UnitsMatcher: CssUnitMatcher<CssUnit> =
  new GenericUnitMatcher<CssUnit>(Object.values(UNIT));
