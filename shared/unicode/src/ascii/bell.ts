import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Bell} type represents `U+0007` BELL (`\a`).
 *
 * @public
 */
export type Bell = CodePoint<0x0007>;

/**
 * The {@link BELL} constant represents `U+0007` BELL (`\a`).
 *
 * @public
 */
export const BELL: Bell = 0x0007 as Bell;
