import type { NumUnit } from "../@x/css-numeric-types";
import type { CssUnitEnum } from "../@x/css-utils";
import { CSS_UNIT } from "../@x/css-utils";

/**
 * The {@link UNIT} constant defines frozen unit identifier literals for CSS
 * Typed OM numeric values, extending {@link @positron/css-utils#UNIT} with
 * `"number"` and `"percent"`.
 *
 * @public
 */
export const UNIT: CssUnitEnum<NumUnit> = Object.freeze({
  ...CSS_UNIT,
  Number: "number",
  Percent: "percent",
});
