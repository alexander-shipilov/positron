import { debug, error, never, template } from "@positron/utils";

import type { CanonicalUnit } from "../canonical/canonical-unit";
import type { Dimension } from "../dimension";
import { CompatibleUnits } from "../compatible/compatible-units";
import { CompatibleUnitsMap } from "../compatible/compatible-units-map";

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
 * {@link CompatibleUnit}.
 *
 * @internal
 */
export function toCanonical(
  value: number,
  unitLike: string,
): Dimension<CanonicalUnit> {
  const unit =
    CompatibleUnits.toUnit(unitLike) ??
    never(
      error(template`Unit ${0} is not compatible`(debug(unitLike)), TypeError),
    );

  const dimension = CompatibleUnitsMap.get(unit) ?? never();

  return [value * dimension[0], dimension[1]];
}
