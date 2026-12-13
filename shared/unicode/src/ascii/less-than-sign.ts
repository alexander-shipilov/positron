import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link LessThanSign} type represents `U+003C` LESS-THAN SIGN
 * (`<`).
 *
 * @public
 */
export type LessThanSign = CodePoint<0x003c>;

/**
 * The {@link LESS_THAN_SIGN} constant represents `U+003C`
 * LESS-THAN SIGN (`<`).
 *
 * @public
 */
export const LESS_THAN_SIGN: LessThanSign = 0x003c as LessThanSign;
