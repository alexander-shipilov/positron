import type { AngleBracketR } from "./angle-bracket-r";
import type { CurlyBracketR } from "./curly-bracket-r";
import type { RoundBracketR } from "./round-bracket-r";
import type { SquareBracketR } from "./square-bracket-r";

/**
 * The {@link BracketR} type represents a union of closing bracket code points.
 *
 * @public
 */
export type BracketR =
  AngleBracketR | CurlyBracketR | RoundBracketR | SquareBracketR;
