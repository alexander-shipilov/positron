import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link SynchronousIdle} type represents `U+0016` SYNCHRONOUS
 * IDLE (`SYN`).
 *
 * @public
 */
export type SynchronousIdle = CodePoint<0x0016>;

/**
 * The {@link SYNCHRONOUS_IDLE} constant represents `U+0016`
 * SYNCHRONOUS IDLE (`SYN`).
 *
 * @public
 */
export const SYNCHRONOUS_IDLE: SynchronousIdle = 0x0016 as SynchronousIdle;
