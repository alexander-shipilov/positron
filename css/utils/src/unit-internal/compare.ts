import type { CssDimension } from "../@x/css-types";
import { CompatibleUnits } from "../units/compatible-units";

import { toCanonical } from "./to-canonical";

/**
 * The {@link compare} function compares two
 * {@link @positron/css-types#Dimension} values by converting
 * compatible units to their canonical unit.
 *
 * @param value1 - The first dimension to compare.
 *
 * @param value2 - The second dimension to compare.
 *
 * @returns `-1` if `value1` is less than `value2`,
 * `0` if `value1` and `value2` are equal
 * `1` if `value1` is greater than `value2`,
 * or `NaN` if the units are incompatible or unsupported.
 *
 * @internal
 */
export function compare(
  value1: CssDimension<string>,
  value2: CssDimension<string>,
): number {
  if (CompatibleUnits.isUnit(value1[1]) && CompatibleUnits.isUnit(value2[1])) {
    const canonical1 = toCanonical(...value1);
    const canonical2 = toCanonical(...value2);

    return canonical1[1] === canonical2[1]
      ? Math.sign(canonical1[0] - canonical2[0]) + 0 // `+ 0` converts `-0` to `0`
      : NaN;
  }

  return NaN;
}
