import type { AngleBracketL } from "./angle-bracket-l";
import type { CurlyBracketL } from "./curly-bracket-l";
import type { RoundBracketL } from "./round-bracket-l";
import type { SquareBracketL } from "./square-bracket-l";

/**
 * The {@link BracketL} type represents a union of opening bracket code points.
 *
 * @public
 */
export type BracketL =
  AngleBracketL | CurlyBracketL | RoundBracketL | SquareBracketL;
