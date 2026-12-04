import { AbsoluteLengthUnits } from "../absolute-length/absolute-length-units";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { RelativeLengths } from "../relative-length/relative-lengths";

import type { LengthUnit } from "./length-unit";

/**
 * The {@link LengthUnits} constant represents a dictionary that stores the
 * `<length>` units.
 *
 * @internal
 */
export const LengthUnits = new GenericUnitMatcher<LengthUnit>([
  ...AbsoluteLengthUnits,
  ...RelativeLengths,
]);
