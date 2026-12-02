import type { CssLengthUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";

import { AbsoluteLengthUnits } from "./absolute-length-units";
import { RelativeLengths } from "./relative-lengths";

/**
 * The {@link LengthUnits} constant represents a dictionary that stores the
 * `<length>` units.
 *
 * @internal
 */
export const LengthUnits = new GenericUnitMatcher<CssLengthUnit>([
  ...AbsoluteLengthUnits,
  ...RelativeLengths,
]);
