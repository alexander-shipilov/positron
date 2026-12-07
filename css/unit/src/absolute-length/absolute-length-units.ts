import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { AbsoluteLengthUnit } from "./absolute-length-unit";

/**
 * The {@link AbsoluteLengthUnits} constant represents a dictionary that
 * stores absolute `<length>` units.
 *
 * @internal
 */
export const AbsoluteLengthUnits = new GenericUnitMatcher<AbsoluteLengthUnit>([
  UNIT.Cm, //
  UNIT.In,
  UNIT.Mm,
  UNIT.Pc,
  UNIT.Pt,
  UNIT.Px,
  UNIT.Q,
]);
