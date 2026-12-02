import type { CssViewportUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link ViewportUnits} constant represents a dictionary
 * that stores the viewport-percentage units.
 *
 * @internal
 */
export const ViewportUnits = new GenericUnitMatcher<CssViewportUnit>([
  UNIT.Dvb,
  UNIT.Dvh,
  UNIT.Dvi,
  UNIT.Dvmax,
  UNIT.Dvmin,
  UNIT.Dvw,
  UNIT.Lvb,
  UNIT.Lvh,
  UNIT.Lvi,
  UNIT.Lvmax,
  UNIT.Lvmin,
  UNIT.Lvw,
  UNIT.Svb,
  UNIT.Svh,
  UNIT.Svi,
  UNIT.Svmax,
  UNIT.Svmin,
  UNIT.Svw,
  UNIT.Vb,
  UNIT.Vh,
  UNIT.Vi,
  UNIT.Vmax,
  UNIT.Vmin,
  UNIT.Vw,
]);
