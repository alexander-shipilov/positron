import type { NumUnitType } from "../@x/css-numeric-types";
import type { CssUnitTypeEnum } from "../@x/css-utils";
import { CSS_UNIT_TYPE } from "../@x/css-utils";

/**
 * The {@link UNIT_TYPE} constant defines frozen base type literals for CSS
 * Typed OM numeric values, extending {@link @positron/css-utils#UNIT_TYPE}
 * with `"percent"`.
 *
 * @public
 */
export const UNIT_TYPE: CssUnitTypeEnum<NumUnitType> = Object.freeze({
  ...CSS_UNIT_TYPE,
  PercentType: "percent",
});
