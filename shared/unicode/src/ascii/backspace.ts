import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Backspace} type represents `U+0008` BACKSPACE (`\b`).
 *
 * @public
 */
export type Backspace = CodePoint<0x0008>;

/**
 * The {@link BACKSPACE} constant represents `U+0008` BACKSPACE
 * (`\b`).
 *
 * @public
 */
export const BACKSPACE: Backspace = 0x0008 as Backspace;
