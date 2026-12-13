import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link PercentSign} type represents `U+0025` PERCENT SIGN (`%`).
 *
 * @public
 */
export type PercentSign = CodePoint<0x0025>;

/**
 * The {@link PERCENT_SIGN} constant represents `U+0025` PERCENT
 * SIGN (`%`).
 *
 * @public
 */
export const PERCENT_SIGN: PercentSign = 0x0025 as PercentSign;
