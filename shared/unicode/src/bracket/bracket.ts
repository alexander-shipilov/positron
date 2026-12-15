import type { LBracket } from "./l-bracket";
import type { RBracket } from "./r-bracket";

/**
 * The {@link Bracket} type represents a union of opening and closing bracket
 * code points.
 *
 * @public
 */
export type Bracket = LBracket | RBracket;
