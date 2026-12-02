import { debug, error, never, template } from "@positron/utils";

import type { CssCanonicalUnit, CssDimension } from "../@x/css-types";
import { CompatibleUnits } from "../units/compatible-units";
import { CompatibleUnitsMap } from "../units/compatible-units-map";

/**
 * The {@link toCanonical} function converts the provided dimension into the
 * canonical unit of measurement.
 *
 * @param value - The dimension numeric value.
 *
 * @param unitLike - The dimension unit identifier.
 *
 * @returns The dimension converted into its canonical unit of measurement.
 *
 * @throws `TypeError` If `unitLike` is not a
 * {@link @positron/css-types#CompatibleUnit}.
 *
 * @internal
 */
export function toCanonical(
  value: number,
  unitLike: string,
): CssDimension<CssCanonicalUnit> {
  const unit =
    CompatibleUnits.toUnit(unitLike) ??
    never(
      error(template`Unit ${0} is not compatible`(debug(unitLike)), TypeError),
    );

  const dimension = CompatibleUnitsMap.get(unit) ?? never();

  return [value * dimension[0], dimension[1]];
}
