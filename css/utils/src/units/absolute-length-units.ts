import type { CssAbsoluteLengthUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link AbsoluteLengthUnits} constant represents a dictionary that
 * stores absolute `<length>` units.
 *
 * @internal
 */
export const AbsoluteLengthUnits =
  new GenericUnitMatcher<CssAbsoluteLengthUnit>([
    UNIT.Cm, //
    UNIT.In,
    UNIT.Mm,
    UNIT.Pc,
    UNIT.Pt,
    UNIT.Px,
    UNIT.Q,
  ]);
