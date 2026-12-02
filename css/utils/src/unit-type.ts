import type { CssUnitType, CssUnitTypeEnum } from "./@x/css-types";

/**
 * The {@link UNIT_TYPE} constant represents an enumeration of identifiers for
 * supported CSS unit types.
 *
 * @public
 */
export const UNIT_TYPE: CssUnitTypeEnum<CssUnitType> = Object.freeze({
  AngleType: "angle",
  FlexType: "flex",
  FrequencyType: "frequency",
  LengthType: "length",
  ResolutionType: "resolution",
  TimeType: "time",
});
