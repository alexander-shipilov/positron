import { debug, error, never, template } from "@positron/utils";

import type { CompatibleUnit } from "../compatible/compatible-unit";
import type { Dimension } from "../dimension";
import { CompatibleUnits } from "../compatible/compatible-units";
import { CompatibleUnitsMap } from "../compatible/compatible-units-map";

/**
 * The {@link toCompatible} function converts a value expressed in a canonical
 * unit into the specified {@link CompatibleUnit}.
 *
 * @param value - The numeric value in canonical units.
 *
 * @param unitLike - The target compatible unit identifier.
 *
 * @returns The dimension converted into the target compatible unit.
 *
 * @throws `TypeError` If `unitLike` is not a
 * {@link CompatibleUnit}.
 *
 * @internal
 */
export function toCompatible(
  value: number,
  unitLike: string,
): Dimension<CompatibleUnit> {
  const compatible =
    CompatibleUnits.toUnit(unitLike) ??
    never(
      error(template`Unit ${0} is not compatible`(debug(unitLike)), TypeError),
    );

  const ratio = CompatibleUnitsMap.get(compatible)?.[0] ?? never();

  return [value / ratio, compatible];
}
