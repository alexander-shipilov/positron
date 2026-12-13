import type { CodePoint } from "../code-point/code-point";

/**
 * The {@link RightSquareBracket} type represents `U+005D` RIGHT SQUARE
 * BRACKET (`]`).
 *
 * @public
 */
export type RightSquareBracket = CodePoint<0x005d>;

/**
 * The {@link RIGHT_SQUARE_BRACKET} constant represents `U+005D`
 * RIGHT SQUARE BRACKET (`]`).
 *
 * @public
 */
export const RIGHT_SQUARE_BRACKET: RightSquareBracket =
  0x005d as RightSquareBracket;
