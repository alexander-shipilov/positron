import type { Nullish } from "@positron/utils";

import type { CssCanonicalUnit } from "../@x/css-types";
import { CompatibleUnits } from "../units/compatible-units";
import { CompatibleUnitsMap } from "../units/compatible-units-map";

/**
 * The {@link getCanonicalUnit} function returns the canonical unit of
 * measurement associated with the provided `unitLike` argument (if it is
 * compatible), or `null` if `unitLike` is not a unit of measurement or is
 * incompatible.
 *
 * @example
 * ```ts
 *  import { getCanonicalUnit, Units } from "@positron/css-utils";
 *
 *  console.log(getCanonicalUnit(Units.In));
 *  // >> "px"
 *
 *  console.log(getCanonicalUnit(Units.Em));
 *  // >> null
 *
 *  console.log(getCanonicalUnit("foo"));
 *  // >> null
 * ```
 *
 * @param unitLike - The unit identifier to resolve.
 *
 * @returns The corresponding {@link @positron/css-types#CanonicalUnit},
 * or `null` if `unitLike` is not a compatible unit.
 *
 * @internal
 */
export function getCanonicalUnit(unitLike: string): Nullish<CssCanonicalUnit> {
  const unit = CompatibleUnits.toUnit(unitLike);

  return unit && (CompatibleUnitsMap.get(unit)?.[1] ?? null);
}
