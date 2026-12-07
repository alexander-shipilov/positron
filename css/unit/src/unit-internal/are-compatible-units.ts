import { getCanonicalUnit } from "./get-canonical-unit";

/**
 * The {@link areCompatibleUnits} function checks whether two numeric units are
 * identical or share the same canonical unit.
 *
 * @param unitLike1 - The first numeric unit.
 *
 * @param unitLike2 - The second numeric unit.
 *
 * @returns `true` if `unitLike1` and `unitLike2` can be converted to each
 * other; otherwise, `false`.
 *
 * @internal
 */
export function areCompatibleUnits(
  unitLike1: string,
  unitLike2: string,
): boolean {
  if (unitLike1 !== unitLike2) {
    return (
      (getCanonicalUnit(unitLike1) ?? NaN) ===
      (getCanonicalUnit(unitLike2) ?? NaN)
    );
  }

  return true;
}
