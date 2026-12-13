import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link DigitOne} type represents `U+0031` DIGIT ONE (`1`).
 *
 * @public
 */
export type DigitOne = CodePoint<0x0031>;

/**
 * The {@link DIGIT_ONE} constant represents `U+0031` DIGIT ONE
 * (`1`).
 *
 * @public
 */
export const DIGIT_ONE: DigitOne = 0x0031 as DigitOne;
