import { GenericUnitMatcher } from "../generic-unit-matcher";
import { UNIT } from "../unit";

import type { CanonicalUnit } from "./canonical-unit";

/**
 * The {@link CanonicalUnits} constant represents a dictionary that stores
 * canonical units.
 *
 * @internal
 */
export const CanonicalUnits = new GenericUnitMatcher<CanonicalUnit>([
  UNIT.Deg, //
  UNIT.Dppx,
  UNIT.Hz,
  UNIT.Px,
  UNIT.S,
]);
