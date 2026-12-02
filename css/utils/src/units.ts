import type { Nullish } from "@positron/utils";

import type {
  CssCanonicalUnit,
  CssCompatibleUnit,
  CssDimension,
  CssUnit,
  CssUnitHelper,
  CssUnitType,
} from "./@x/css-types";
import { areCompatibleUnits } from "./unit-internal/are-compatible-units";
import { compare } from "./unit-internal/compare";
import { getCanonicalUnit } from "./unit-internal/get-canonical-unit";
import { getUnitType } from "./unit-internal/get-unit-type";
import { toCanonical } from "./unit-internal/to-canonical";
import { toCompatible } from "./unit-internal/to-compatible";
import { UnitsMatcher } from "./units-matcher";
import { AngleUnits } from "./units/angle-units";
import { CanonicalUnits } from "./units/canonical-units";
import { CompatibleUnits } from "./units/compatible-units";
import { FlexUnits } from "./units/flex-units";
import { FrequencyUnits } from "./units/frequency-units";
import { LengthUnits } from "./units/length-units";
import { ResolutionUnits } from "./units/resolution-units";
import { TimeUnits } from "./units/time-units";

/**
 * The {@link Units} constant represents a set of available units.
 *
 * @public
 */
export const Units: CssUnitHelper<CssUnit, CssUnitType> = Object.assign(
  UnitsMatcher,
  {
    areCompatibleUnits(unitLike1: string, unitLike2: string): boolean {
      return areCompatibleUnits(unitLike1, unitLike2);
    },

    compare(
      dimension1: CssDimension<string>,
      dimension2: CssDimension<string>,
    ): number {
      return compare(dimension1, dimension2);
    },

    getCanonicalUnit(unitLike: string): Nullish<CssCanonicalUnit> {
      return getCanonicalUnit(unitLike);
    },

    getUnitType(unitLike: string): Nullish<CssUnitType> {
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

    toCanonical(
      value: number,
      unitLike: string,
    ): CssDimension<CssCanonicalUnit> {
      return toCanonical(value, unitLike);
    },

    toCompatible(
      value: number,
      unitLike: string,
    ): CssDimension<CssCompatibleUnit> {
      return toCompatible(value, unitLike);
    },
  },
);
