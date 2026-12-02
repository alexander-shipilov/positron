import type { NumUnitType } from "../@x/css-numeric-types";
import type { CssUnitTypeEnum } from "../@x/css-utils";
import { CSS_UNIT_TYPE } from "../@x/css-utils";

/**
 * @public
 */
export const UNIT_TYPE: CssUnitTypeEnum<NumUnitType> = Object.freeze({
  ...CSS_UNIT_TYPE,
  PercentType: "percent",
});
