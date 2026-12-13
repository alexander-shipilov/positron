import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link Comma} type represents `U+002C` COMMA (`,`).
 *
 * @public
 */
export type Comma = CodePoint<0x002c>;

/**
 * The {@link COMMA} constant represents `U+002C` COMMA (`,`).
 *
 * @public
 */
export const COMMA: Comma = 0x002c as Comma;
