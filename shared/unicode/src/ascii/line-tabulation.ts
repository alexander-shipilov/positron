import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link LineTabulation} type represents `U+000B` LINE
 * TABULATION (`\v`).
 *
 * @public
 */
export type LineTabulation = CodePoint<0x000b>;

/**
 * The {@link LINE_TABULATION} constant represents `U+000B` LINE
 * TABULATION (`\v`).
 *
 * @public
 */
export const LINE_TABULATION: LineTabulation = 0x000b as LineTabulation;
