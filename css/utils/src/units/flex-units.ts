import type { CssFlexUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link FlexUnits} constant represents a dictionary that stores the
 * `<flex>` units.
 *
 * @internal
 */
export const FlexUnits = new GenericUnitMatcher<CssFlexUnit>([
  UNIT.Fr, //
]);
