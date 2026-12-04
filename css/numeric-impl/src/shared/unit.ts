import type { NumUnit } from "../@x/css-numeric-types";
import type { CssUnitEnum } from "../@x/css-unit";
import { CSS_UNIT } from "../@x/css-unit";

/**
 * The {@link UNIT} constant defines frozen unit identifier literals for CSS
 * Typed OM numeric values, extending {@link @positron/css-unit#UNIT} with
 * `"number"` and `"percent"`.
 *
 * @public
 */
export const UNIT: CssUnitEnum<NumUnit> = Object.freeze({
  ...CSS_UNIT,
  Number: "number",
  Percent: "percent",
});
