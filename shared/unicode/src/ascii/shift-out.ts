import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link ShiftOut} type represents `U+000E` SHIFT OUT (`SO`).
 *
 * @public
 */
export type ShiftOut = CodePoint<0x000e>;

/**
 * The {@link SHIFT_OUT} constant represents `U+000E` SHIFT OUT
 * (`SO`).
 *
 * @public
 */
export const SHIFT_OUT: ShiftOut = 0x000e as ShiftOut;
