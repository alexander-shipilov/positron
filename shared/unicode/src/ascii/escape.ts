import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Escape} type represents `U+001B` ESCAPE (`ESC`).
 *
 * @public
 */
export type Escape = CodePoint<0x001b>;

/**
 * The {@link ESCAPE} constant represents `U+001B` ESCAPE (`ESC`).
 *
 * @public
 */
export const ESCAPE: Escape = 0x001b as Escape;
