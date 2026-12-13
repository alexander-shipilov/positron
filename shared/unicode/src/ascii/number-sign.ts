import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link NumberSign} type represents `U+0023` NUMBER SIGN (`#`).
 *
 * @public
 */
export type NumberSign = CodePoint<0x0023>;

/**
 * The {@link NUMBER_SIGN} constant represents `U+0023` NUMBER SIGN
 * (`#`).
 *
 * @public
 */
export const NUMBER_SIGN: NumberSign = 0x0023 as NumberSign;
