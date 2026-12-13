import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link HyphenMinus} type represents `U+002D` HYPHEN-MINUS (`-`).
 *
 * @public
 */
export type HyphenMinus = CodePoint<0x002d>;

/**
 * The {@link HYPHEN_MINUS} constant represents `U+002D` HYPHEN-MINUS
 * (`-`).
 *
 * @public
 */
export const HYPHEN_MINUS: HyphenMinus = 0x002d as HyphenMinus;
