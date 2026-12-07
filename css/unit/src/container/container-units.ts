import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { ContainerUnit } from "./container-unit";

/**
 * The {@link ContainerUnits} constant represents a dictionary
 * that stores the container percentage units.
 *
 * @internal
 */
export const ContainerUnits = new GenericUnitMatcher<ContainerUnit>([
  UNIT.Cqb, //
  UNIT.Cqh,
  UNIT.Cqi,
  UNIT.Cqmax,
  UNIT.Cqmin,
  UNIT.Cqw,
]);
