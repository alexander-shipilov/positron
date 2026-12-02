import type { Nullish } from "@positron/utils";

import type { NumUnitType } from "../@x/css-numeric-types";

import { UnitTypeMap } from "./unit-type-map";
import { UnitsMatcher } from "./units-matcher";

/**
 * The {@link getUnitType} function returns the unit category
 * ({@link @positron/css-types#UnitType}) associated with the provided
 * `unitLike` argument, or `null` if `unitLike` is not a recognized unit.
 *
 * @param unitLike - The unit identifier to resolve.
 *
 * @returns The corresponding {@link @positron/css-types#UnitType}, or `null`
 * if `unitLike` is not recognized.
 *
 * @internal
 */
export function getUnitType(unitLike: string): Nullish<NumUnitType> {
  const unit = UnitsMatcher.toUnit(unitLike);

  return unit && (UnitTypeMap.get(unit) ?? null);
}
