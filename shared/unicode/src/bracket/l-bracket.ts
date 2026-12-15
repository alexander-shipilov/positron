import type { LAngleBracket } from "./l-angle-bracket";
import type { LCurlyBracket } from "./l-curly-bracket";
import type { LRoundBracket } from "./l-round-bracket";
import type { LSquareBracket } from "./l-square-bracket";

/**
 * The {@link LBracket} type represents a union of opening bracket code points.
 *
 * @public
 */
export type LBracket =
  LAngleBracket | LCurlyBracket | LRoundBracket | LSquareBracket;
