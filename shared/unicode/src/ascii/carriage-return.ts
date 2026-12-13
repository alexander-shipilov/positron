import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link CarriageReturn} type represents `U+000D` CARRIAGE
 * RETURN (`\r`).
 *
 * @public
 */
export type CarriageReturn = CodePoint<0x000d>;

/**
 * The {@link CARRIAGE_RETURN} constant represents `U+000D` CARRIAGE
 * RETURN (`\r`).
 *
 * @public
 */
export const CARRIAGE_RETURN: CarriageReturn = 0x000d as CarriageReturn;
