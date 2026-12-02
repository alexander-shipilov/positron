import type { UNIT_TYPE } from "../shared/unit-type";

/**
 * @public
 */
export interface TypeMapEntries {
  [UNIT_TYPE.AngleType]?: number;
  [UNIT_TYPE.FlexType]?: number;
  [UNIT_TYPE.FrequencyType]?: number;
  [UNIT_TYPE.LengthType]?: number;
  [UNIT_TYPE.PercentType]?: number;
  [UNIT_TYPE.ResolutionType]?: number;
  [UNIT_TYPE.TimeType]?: number;
}
