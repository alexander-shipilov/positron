import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link LowLine} type represents `U+005F` LOW LINE (`_`).
 *
 * @public
 */
export type LowLine = CodePoint<0x005f>;

/**
 * The {@link LOW_LINE} constant represents `U+005F` LOW LINE (`_`).
 *
 * @public
 */
export const LOW_LINE: LowLine = 0x005f as LowLine;
