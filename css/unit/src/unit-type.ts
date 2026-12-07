import type { UnitType } from "./unit-type/unit-type";
import type { UnitTypeEnum } from "./unit-type/unit-type-enum";

/**
 * The {@link UNIT_TYPE} constant represents an enumeration of identifiers for
 * supported CSS unit types.
 *
 * @public
 */
export const UNIT_TYPE: UnitTypeEnum<UnitType> = Object.freeze({
  AngleType: "angle",
  FlexType: "flex",
  FrequencyType: "frequency",
  LengthType: "length",
  ResolutionType: "resolution",
  TimeType: "time",
});
