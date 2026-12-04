import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { FlexUnit } from "./flex-unit";

/**
 * The {@link FlexUnits} constant represents a dictionary that stores the
 * `<flex>` units.
 *
 * @internal
 */
export const FlexUnits = new GenericUnitMatcher<FlexUnit>([
  UNIT.Fr, //
]);
