import type { CssContainerUnit } from "../@x/css-types";
import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

/**
 * The {@link ContainerUnits} constant represents a dictionary
 * that stores the container percentage units.
 *
 * @internal
 */
export const ContainerUnits = new GenericUnitMatcher<CssContainerUnit>([
  UNIT.Cqb, //
  UNIT.Cqh,
  UNIT.Cqi,
  UNIT.Cqmax,
  UNIT.Cqmin,
  UNIT.Cqw,
]);
