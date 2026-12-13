import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Acknowledge} type represents `U+0006` ACKNOWLEDGE
 * (`ACK`).
 *
 * @public
 */
export type Acknowledge = CodePoint<0x0006>;

/**
 * The {@link ACKNOWLEDGE} constant represents `U+0006` ACKNOWLEDGE
 * (`ACK`).
 *
 * @public
 */
export const ACKNOWLEDGE: Acknowledge = 0x0006 as Acknowledge;
