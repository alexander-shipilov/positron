import type { NumUnit, NumUnitType } from "../@x/css-numeric-types";
import { CssUnitTypeMap } from "../@x/css-utils";

import { UNIT } from "./unit";
import { UNIT_TYPE } from "./unit-type";

/**
 * The {@link UnitTypeMap} constant represents a mapping from each supported
 * CSS unit identifier to its corresponding {@link
 * @positron/css-types#UnitType}.
 *
 * @public
 */
export const UnitTypeMap: ReadonlyMap<NumUnit, NumUnitType> = new Map([
  ...CssUnitTypeMap,
  [UNIT.Percent, UNIT_TYPE.PercentType],
]);
