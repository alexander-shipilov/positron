import type { NumUnit } from "../@x/css-numeric-types";
import type { CssUnitEnum } from "../@x/css-utils";
import { CSS_UNIT } from "../@x/css-utils";

/**
 * @public
 */
export const UNIT: CssUnitEnum<NumUnit> = Object.freeze({
  ...CSS_UNIT,
  Number: "number",
  Percent: "percent",
});
