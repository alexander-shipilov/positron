import type { RAngleBracket } from "./r-angle-bracket";
import type { RCurlyBracket } from "./r-curly-bracket";
import type { RRoundBracket } from "./r-round-bracket";
import type { RSquareBracket } from "./r-square-bracket";

/**
 * The {@link RBracket} type represents a union of closing bracket code points.
 *
 * @public
 */
export type RBracket =
  RAngleBracket | RCurlyBracket | RRoundBracket | RSquareBracket;
