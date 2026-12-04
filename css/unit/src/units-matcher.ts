import type { Unit } from "./unit";
import type { UnitMatcher } from "./unit-matcher";
import { GenericUnitMatcher } from "./generic-unit-matcher";
import { UNIT } from "./unit";

/**
 * The {@link UnitsMatcher} constant represents the default case-insensitive
 * {@link UnitMatcher} covering all supported CSS units.
 *
 * @internal
 */
export const UnitsMatcher: UnitMatcher<Unit> = new GenericUnitMatcher<Unit>(
  Object.values(UNIT),
);
