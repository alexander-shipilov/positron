import type { Nullish } from "@positron/utils";

import type { NumUnitType } from "../@x/css-numeric-types";
import type { NumUnit } from "../@x/css-numeric-types";
import type {
  CssCanonicalUnit,
  CssCompatibleUnit,
  CssDimension,
  CssUnitHelper,
} from "../@x/css-unit";
import { CssUnits } from "../@x/css-unit";

import { getUnitType } from "./get-unit-type";
import { UnitsMatcher } from "./units-matcher";

/**
 * The {@link Units} read-only variable represents a case-insensitive
 * dictionary containing all {@link @positron/css-numeric-types#Unit}
 * identifiers.
 *
 * @public
 */
export const Units: CssUnitHelper<NumUnit, NumUnitType> = Object.assign(
  UnitsMatcher,
  {
    areCompatibleUnits(unitLike1: string, unitLike2: string): boolean {
      return CssUnits.areCompatibleUnits(unitLike1, unitLike2);
    },

    compare(
      dimension1: CssDimension<string>,
      dimension2: CssDimension<string>,
    ): number {
      return CssUnits.compare(dimension1, dimension2);
    },

    getCanonicalUnit(unitLike: string): Nullish<CssCanonicalUnit> {
      return CssUnits.getCanonicalUnit(unitLike);
    },

    getUnitType(unitLike: string): Nullish<NumUnitType> {
      return getUnitType(unitLike);
    },

    isAngleUnit(maybeUnit: string): boolean {
      return CssUnits.isAngleUnit(maybeUnit);
    },

    isCanonicalUnit(maybeUnit: string): boolean {
      return CssUnits.isCanonicalUnit(maybeUnit);
    },

    isCompatibleUnit(maybeUnit: string): boolean {
      return CssUnits.isCompatibleUnit(maybeUnit);
    },

    isFlexUnit(maybeUnit: string): boolean {
      return CssUnits.isFlexUnit(maybeUnit);
    },

    isFrequencyUnit(maybeUnit: string): boolean {
      return CssUnits.isFrequencyUnit(maybeUnit);
    },

    isLengthUnit(maybeUnit: string): boolean {
      return CssUnits.isLengthUnit(maybeUnit);
    },

    isResolutionUnit(maybeUnit: string): boolean {
      return CssUnits.isResolutionUnit(maybeUnit);
    },

    isTimeUnit(maybeUnit: string): boolean {
      return CssUnits.isTimeUnit(maybeUnit);
    },

    toCanonical(
      value: number,
      unitLike: string,
    ): CssDimension<CssCanonicalUnit> {
      return CssUnits.toCanonical(value, unitLike);
    },

    toCompatible(
      value: number,
      unitLike: string,
    ): CssDimension<CssCompatibleUnit> {
      return CssUnits.toCompatible(value, unitLike);
    },
  },
);
