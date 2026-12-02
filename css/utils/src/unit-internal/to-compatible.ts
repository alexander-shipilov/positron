import { debug, error, never, template } from "@positron/utils";

import type { CssCompatibleUnit, CssDimension } from "../@x/css-types";
import { CompatibleUnits } from "../units/compatible-units";
import { CompatibleUnitsMap } from "../units/compatible-units-map";

/**
 * The {@link toCompatible} function converts a value expressed in a canonical
 * unit into the specified {@link @positron/css-types#CompatibleUnit}.
 *
 * @param value - The numeric value in canonical units.
 *
 * @param unitLike - The target compatible unit identifier.
 *
 * @returns The dimension converted into the target compatible unit.
 *
 * @throws `TypeError` If `unitLike` is not a
 * {@link @positron/css-types#CompatibleUnit}.
 *
 * @internal
 */
export function toCompatible(
  value: number,
  unitLike: string,
): CssDimension<CssCompatibleUnit> {
  const compatible =
    CompatibleUnits.toUnit(unitLike) ??
    never(
      error(template`Unit ${0} is not compatible`(debug(unitLike)), TypeError),
    );

  const ratio = CompatibleUnitsMap.get(compatible)?.[0] ?? never();

  return [value / ratio, compatible];
}
