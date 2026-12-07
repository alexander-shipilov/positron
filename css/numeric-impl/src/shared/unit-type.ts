import type { NumUnitType } from "../@x/css-numeric-types";
import type { CssUnitTypeEnum } from "../@x/css-unit";
import { CSS_UNIT_TYPE } from "../@x/css-unit";

/**
 * The {@link UNIT_TYPE} constant defines frozen base type literals for CSS
 * Typed OM numeric values, extending {@link @positron/css-unit#UNIT_TYPE}
 * with `"percent"`.
 *
 * @public
 */
export const UNIT_TYPE: CssUnitTypeEnum<NumUnitType> = Object.freeze({
  ...CSS_UNIT_TYPE,
  PercentType: "percent",
});
