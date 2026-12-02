import type { PxUnit } from "../absolute-length/px-unit";
import type { DegUnit } from "../angle/deg-unit";
import type { HzUnit } from "../frequency/hz-unit";
import type { DppxUnit } from "../resolution/dppx-unit";
import type { SUnit } from "../time/s-unit";

/**
 * The {@link CanonicalUnit} type represents the canonical units for each
 * group of compatible units.
 *
 * @remarks
 *
 *   - The canonical unit for `<angle>` units is `"deg"`.
 *
 *   - The canonical unit for absolute `<length>` units is `"px"`.
 *
 *   - The canonical unit for `<resolution>` units is `"dppx"`.
 *
 *   - The canonical unit for `<frequency>` units is `"hz"`.
 *
 *   - The canonical unit for `<duration>` units is `"s"`.
 *
 * @public
 */
export type CanonicalUnit =
  | DegUnit //
  | DppxUnit
  | HzUnit
  | PxUnit
  | SUnit;
