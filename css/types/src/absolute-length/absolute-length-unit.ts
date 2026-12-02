import type { CmUnit } from "./cm-unit";
import type { InUnit } from "./in-unit";
import type { MmUnit } from "./mm-unit";
import type { PcUnit } from "./pc-unit";
import type { PtUnit } from "./pt-unit";
import type { PxUnit } from "./px-unit";
import type { QUnit } from "./q-unit";

/**
 * The {@link AbsoluteLengthUnit} type represents the absolute `<length>`
 * units, which are fixed in relation to each other and anchored to some
 * physical measurement.
 *
 * @remarks
 * The absolute units consist of the physical units ({@link CmUnit},
 * {@link InUnit}, {@link MmUnit}, {@link PcUnit}, {@link PtUnit},
 * {@link PxUnit}, and {@link QUnit}).
 *
 * All of the {@link AbsoluteLengthUnit} units are compatible, and
 * {@link PxUnit} is their canonical unit.
 *
 * @public
 */
export type AbsoluteLengthUnit =
  | CmUnit //
  | InUnit
  | MmUnit
  | PcUnit
  | PtUnit
  | PxUnit
  | QUnit;
