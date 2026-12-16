import type { BracketL } from "./bracket-l";
import type { BracketR } from "./bracket-r";

/**
 * The {@link Bracket} type represents a union of opening and closing bracket
 * code points.
 *
 * @public
 */
export type Bracket = BracketL | BracketR;
