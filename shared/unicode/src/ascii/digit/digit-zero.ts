import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link DigitZero} type represents `U+0030` DIGIT ZERO (`0`).
 *
 * @public
 */
export type DigitZero = CodePoint<0x0030>;

/**
 * The {@link DIGIT_ZERO} constant represents `U+0030` DIGIT ZERO
 * (`0`).
 *
 * @public
 */
export const DIGIT_ZERO: DigitZero = 0x0030 as DigitZero;
