import type { DpcmUnit } from "./dpcm-unit";
import type { DpiUnit } from "./dpi-unit";
import type { DppxUnit } from "./dppx-unit";
import type { XUnit } from "./x-unit";

/**
 * The {@link ResolutionUnit} type represents the units denoted by CSS
 * specification as `<resolution>`.
 *
 * @remarks
 * The `<resolution>` unit represents the size of a single `"dot"` in a
 * graphical representation by indicating how many of these dots fit in a
 * `in`, `cm`, or `px`.
 *
 * All `<resolution>` units are compatible, and {@link DppxUnit} is
 * their canonical unit.
 *
 * @public
 */
export type ResolutionUnit = DpcmUnit | DpiUnit | DppxUnit | XUnit;
