import type { RoundBracketL } from "./round-bracket-l";
import type { RoundBracketR } from "./round-bracket-r";

/**
 * The {@link RoundBracket} type represents a union of opening and closing
 * round bracket code points.
 *
 * @public
 */
export type RoundBracket = RoundBracketL | RoundBracketR;
