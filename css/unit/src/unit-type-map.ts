import type { Unit } from "./unit";
import type { UnitType } from "./unit-type/unit-type";
import { AngleUnits } from "./angle/angle-units";
import { FlexUnits } from "./flex/flex-units";
import { FrequencyUnits } from "./frequency/frequency-units";
import { LengthUnits } from "./length/length-units";
import { ResolutionUnits } from "./resolution/resolution-units";
import { TimeUnits } from "./time/time-units";
import { UNIT_TYPE } from "./unit-type";

/**
 * The {@link UnitTypeMap} constant represents a mapping from each supported
 * CSS unit identifier to its corresponding {@link UnitType}.
 *
 * @public
 */
export const UnitTypeMap: ReadonlyMap<Unit, UnitType> = new Map([
  ...[...AngleUnits].map((unit): [Unit, UnitType] => [
    unit,
    UNIT_TYPE.AngleType,
  ]),
  ...[...FlexUnits].map((unit): [Unit, UnitType] => [unit, UNIT_TYPE.FlexType]),
  ...[...FrequencyUnits].map((unit): [Unit, UnitType] => [
    unit,
    UNIT_TYPE.FrequencyType,
  ]),
  ...[...LengthUnits].map((unit): [Unit, UnitType] => [
    unit,
    UNIT_TYPE.LengthType,
  ]),
  ...[...ResolutionUnits].map((unit): [Unit, UnitType] => [
    unit,
    UNIT_TYPE.ResolutionType,
  ]),
  ...[...TimeUnits].map((unit): [Unit, UnitType] => [unit, UNIT_TYPE.TimeType]),
]);
