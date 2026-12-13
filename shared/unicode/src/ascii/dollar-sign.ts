import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link DollarSign} type represents `U+0024` DOLLAR SIGN (`$`).
 *
 * @public
 */
export type DollarSign = CodePoint<0x0024>;

/**
 * The {@link DOLLAR_SIGN} constant represents `U+0024` DOLLAR SIGN
 * (`$`).
 *
 * @public
 */
export const DOLLAR_SIGN: DollarSign = 0x0024 as DollarSign;
