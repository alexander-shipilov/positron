import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link VerticalLine} type represents `U+007C` VERTICAL LINE
 * (`|`).
 *
 * @public
 */
export type VerticalLine = CodePoint<0x007c>;

/**
 * The {@link VERTICAL_LINE} constant represents `U+007C` VERTICAL
 * LINE (`|`).
 *
 * @public
 */
export const VERTICAL_LINE: VerticalLine = 0x007c as VerticalLine;
