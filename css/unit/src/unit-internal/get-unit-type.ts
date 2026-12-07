import type { Nullish } from "@positron/utils";

import type { UnitType } from "../unit-type/unit-type";
import { UnitTypeMap } from "../unit-type-map";
import { UnitsMatcher } from "../units-matcher";

/**
 * The {@link getUnitType} function returns the unit category
 * ({@link UnitType}) associated with the provided
 * `unitLike` argument, or `null` if `unitLike` is not a recognized unit.
 *
 * @param unitLike - The unit identifier to resolve.
 *
 * @returns The corresponding {@link UnitType}, or `null`
 * if `unitLike` is not recognized.
 *
 * @internal
 */
export function getUnitType(unitLike: string): Nullish<UnitType> {
  const unit = UnitsMatcher.toUnit(unitLike);

  return unit && (UnitTypeMap.get(unit) ?? null);
}
