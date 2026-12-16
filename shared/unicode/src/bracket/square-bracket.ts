import type { SquareBracketL } from "./square-bracket-l";
import type { SquareBracketR } from "./square-bracket-r";

/**
 * The {@link SquareBracket} type represents a union of opening and closing
 * square bracket code points.
 *
 * @public
 */
export type SquareBracket = SquareBracketL | SquareBracketR;
