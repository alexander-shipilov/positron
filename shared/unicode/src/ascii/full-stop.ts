import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link FullStop} type represents `U+002E` FULL STOP (`.`).
 *
 * @public
 */
export type FullStop = CodePoint<0x002e>;

/**
 * The {@link FULL_STOP} constant represents `U+002E` FULL STOP
 * (`.`).
 *
 * @public
 */
export const FULL_STOP: FullStop = 0x002e as FullStop;
