import type { AngleBracketL } from "./angle-bracket-l";
import type { AngleBracketR } from "./angle-bracket-r";

/**
 * The {@link AngleBracket} type represents a union of opening and closing
 * angle bracket code points.
 *
 * @public
 */
export type AngleBracket = AngleBracketL | AngleBracketR;
