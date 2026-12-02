import type { CssRelativeLengthUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";

import { ContainerUnits } from "./container-units";
import { FontUnits } from "./font-units";
import { ViewportUnits } from "./viewport-units";

/**
 * The {@link RelativeLengths} constant represents a dictionary that
 * stores relative `<length>` units.
 *
 * @internal
 */
export const RelativeLengths = new GenericUnitMatcher<CssRelativeLengthUnit>([
  ...ContainerUnits,
  ...FontUnits,
  ...ViewportUnits,
]);
