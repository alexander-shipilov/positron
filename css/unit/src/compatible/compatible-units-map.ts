import type { CanonicalUnit } from "../canonical/canonical-unit";
import type { Dimension } from "../dimension";
import type { Unit } from "../unit";
import { UNIT } from "../unit";

import type { CompatibleUnit } from "./compatible-unit";

/**
 * The {@link CompatibleUnitsMap} constant represents a mapping of conversion
 * ratios between compatible units and their canonical units.
 *
 * @internal
 */
export const CompatibleUnitsMap: ReadonlyMap<
  Unit,
  Dimension<CanonicalUnit>
> = new Map<CompatibleUnit, Dimension<CanonicalUnit>>([
  // 1 cm = 1 in / 2.54 = 96 px / 2.54
  [UNIT.Cm, [96 / 2.54, UNIT.Px]],
  // 1 deg = 1 deg
  [UNIT.Deg, [1, UNIT.Deg]],
  // 1 dpcm = 2.54 dpi = 2.54 dppx / 96
  [UNIT.Dpcm, [2.54 / 96, UNIT.Dppx]],
  // 1 dpi = 1 dppx / 96
  [UNIT.Dpi, [1 / 96, UNIT.Dppx]],
  // 1 dppx = 1 dppx
  [UNIT.Dppx, [1, UNIT.Dppx]],
  // 1 grad = 1 turn / 400 = 360 deg / 400
  [UNIT.Grad, [360 / 400, UNIT.Deg]],
  // 1 Hz = 1 Hz
  [UNIT.Hz, [1, UNIT.Hz]],
  // 1 in = 96 px
  [UNIT.In, [96, UNIT.Px]],
  // 1 kHz = 1000 Hz
  [UNIT.Khz, [1000, UNIT.Hz]],
  // 1 mm = 1 cm / 10 = 96 px / 2.54 / 10
  [UNIT.Mm, [96 / 2.54 / 10, UNIT.Px]],
  // 1 ms = 1 s / 1000
  [UNIT.Ms, [1 / 1000, UNIT.S]],
  // 1 pc = 12 pt = 1 in / 6 = 96 px / 6
  [UNIT.Pc, [96 / 6, UNIT.Px]],
  // 1 pt = 1 in / 72 = 96 px / 72
  [UNIT.Pt, [96 / 72, UNIT.Px]],
  // 1 px = 1 px
  [UNIT.Px, [1, UNIT.Px]],
  // 1 Q = 1 cm / 40 = 96 px / 2.54 / 40
  [UNIT.Q, [96 / 2.54 / 40, UNIT.Px]],
  // 1 rad = 1 turn / 2π = 360 deg / 2π
  [UNIT.Rad, [180 / Math.PI, UNIT.Deg]],
  // 1 s = 1 s
  [UNIT.S, [1, UNIT.S]],
  // 1 turn = 360 deg
  [UNIT.Turn, [360, UNIT.Deg]],
  // 1 x = 1 dppx
  [UNIT.X, [1, UNIT.Dppx]],
]);
