import type { ClassifierRangeMap } from "../classifier-range-map";

/**
 * The {@link isValidRangeMap} predicate checks whether `rangeMap` has at
 * most `32` entries so each key fits within a 32-bit integer bitmask.
 *
 * @param rangeMap - The range map to validate.
 *
 * @returns `true` if `rangeMap.size <= 32`; otherwise, `false`.
 *
 * @internal
 */
export function isValidRangeMap(
  rangeMap: Readonly<ClassifierRangeMap<string>>,
): boolean {
  return rangeMap.size <= 32;
}
