import type { AbsoluteLengthUnit } from "../absolute-length/absolute-length-unit";
import type { RelativeLengthUnit } from "../relative-length/relative-length-unit";

/**
 * The {@link LengthUnit} type represents the `<length>` units.
 *
 * @remarks
 * The `<length>` unit represents an absolute or relative distance.
 *
 * Absolute `<length>` units are compatible, and {@link PxUnit} is their
 * canonical unit.
 *
 * @public
 */
export type LengthUnit = AbsoluteLengthUnit | RelativeLengthUnit;
