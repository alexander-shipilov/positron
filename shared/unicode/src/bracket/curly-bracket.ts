import type { CurlyBracketL } from "./curly-bracket-l";
import type { CurlyBracketR } from "./curly-bracket-r";

/**
 * The {@link CurlyBracket} type represents a union of opening and closing
 * curly bracket code points.
 *
 * @public
 */
export type CurlyBracket = CurlyBracketL | CurlyBracketR;
