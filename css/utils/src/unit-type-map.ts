import type { CssUnit, CssUnitType } from "./@x/css-types";
import { UNIT_TYPE } from "./unit-type";
import { AngleUnits } from "./units/angle-units";
import { FlexUnits } from "./units/flex-units";
import { FrequencyUnits } from "./units/frequency-units";
import { LengthUnits } from "./units/length-units";
import { ResolutionUnits } from "./units/resolution-units";
import { TimeUnits } from "./units/time-units";

/**
 * The {@link UnitTypeMap} constant represents a mapping from each supported
 * CSS unit identifier to its corresponding {@link
 * @positron/css-types#UnitType}.
 *
 * @public
 */
export const UnitTypeMap: ReadonlyMap<CssUnit, CssUnitType> = new Map([
  ...[...AngleUnits].map((unit): [CssUnit, CssUnitType] => [
    unit,
    UNIT_TYPE.AngleType,
  ]),
  ...[...FlexUnits].map((unit): [CssUnit, CssUnitType] => [
    unit,
    UNIT_TYPE.FlexType,
  ]),
  ...[...FrequencyUnits].map((unit): [CssUnit, CssUnitType] => [
    unit,
    UNIT_TYPE.FrequencyType,
  ]),
  ...[...LengthUnits].map((unit): [CssUnit, CssUnitType] => [
    unit,
    UNIT_TYPE.LengthType,
  ]),
  ...[...ResolutionUnits].map((unit): [CssUnit, CssUnitType] => [
    unit,
    UNIT_TYPE.ResolutionType,
  ]),
  ...[...TimeUnits].map((unit): [CssUnit, CssUnitType] => [
    unit,
    UNIT_TYPE.TimeType,
  ]),
]);
