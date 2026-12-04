import { ContainerUnits } from "../container/container-units";
import { FontUnits } from "../font/font-units";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { ViewportUnits } from "../viewport/viewport-units";

import type { RelativeLengthUnit } from "./relative-length-unit";

/**
 * The {@link RelativeLengths} constant represents a dictionary that
 * stores relative `<length>` units.
 *
 * @internal
 */
export const RelativeLengths = new GenericUnitMatcher<RelativeLengthUnit>([
  ...ContainerUnits,
  ...FontUnits,
  ...ViewportUnits,
]);
