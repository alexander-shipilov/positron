import type { Nullish } from "@positron/utils";

import type { CanonicalUnit } from "./canonical/canonical-unit";
import type { CompatibleUnit } from "./compatible/compatible-unit";
import type { Dimension } from "./dimension";
import type { Unit } from "./unit";
import type { UnitHelper } from "./unit-helper";
import type { UnitType } from "./unit-type/unit-type";
import { AngleUnits } from "./angle/angle-units";
import { CanonicalUnits } from "./canonical/canonical-units";
import { CompatibleUnits } from "./compatible/compatible-units";
import { FlexUnits } from "./flex/flex-units";
import { FrequencyUnits } from "./frequency/frequency-units";
import { LengthUnits } from "./length/length-units";
import { ResolutionUnits } from "./resolution/resolution-units";
import { TimeUnits } from "./time/time-units";
import { areCompatibleUnits } from "./unit-internal/are-compatible-units";
import { compare } from "./unit-internal/compare";
import { getCanonicalUnit } from "./unit-internal/get-canonical-unit";
import { getUnitType } from "./unit-internal/get-unit-type";
import { toCanonical } from "./unit-internal/to-canonical";
import { toCompatible } from "./unit-internal/to-compatible";
import { UnitsMatcher } from "./units-matcher";

/**
 * The {@link Units} constant represents a set of available units.
 *
 * @public
 */
export const Units: UnitHelper<Unit, UnitType> = Object.assign(UnitsMatcher, {
  areCompatibleUnits(unitLike1: string, unitLike2: string): boolean {
    return areCompatibleUnits(unitLike1, unitLike2);
  },

  compare(
    dimension1: Dimension<string>,
    dimension2: Dimension<string>,
  ): number {
    return compare(dimension1, dimension2);
  },

  getCanonicalUnit(unitLike: string): Nullish<CanonicalUnit> {
    return getCanonicalUnit(unitLike);
  },

  getUnitType(unitLike: string): Nullish<UnitType> {
    return getUnitType(unitLike);
  },

  isAngleUnit(maybeUnit: string): boolean {
    return AngleUnits.isUnit(maybeUnit);
  },

  isCanonicalUnit(maybeUnit: string): boolean {
    return CanonicalUnits.isUnit(maybeUnit);
  },

  isCompatibleUnit(maybeUnit: string): boolean {
    return CompatibleUnits.isUnit(maybeUnit);
  },

  isFlexUnit(maybeUnit: string): boolean {
    return FlexUnits.isUnit(maybeUnit);
  },

  isFrequencyUnit(maybeUnit: string): boolean {
    return FrequencyUnits.isUnit(maybeUnit);
  },

  isLengthUnit(maybeUnit: string): boolean {
    return LengthUnits.isUnit(maybeUnit);
  },

  isResolutionUnit(maybeUnit: string): boolean {
    return ResolutionUnits.isUnit(maybeUnit);
  },

  isTimeUnit(maybeUnit: string): boolean {
    return TimeUnits.isUnit(maybeUnit);
  },

  toCanonical(value: number, unitLike: string): Dimension<CanonicalUnit> {
    return toCanonical(value, unitLike);
  },

  toCompatible(value: number, unitLike: string): Dimension<CompatibleUnit> {
    return toCompatible(value, unitLike);
  },
});
