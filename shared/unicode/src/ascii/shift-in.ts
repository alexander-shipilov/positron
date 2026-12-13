import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link ShiftIn} type represents `U+000F` SHIFT IN (`SI`).
 *
 * @public
 */
export type ShiftIn = CodePoint<0x000f>;

/**
 * The {@link SHIFT_IN} constant represents `U+000F` SHIFT IN (`SI`).
 *
 * @public
 */
export const SHIFT_IN: ShiftIn = 0x000f as ShiftIn;
