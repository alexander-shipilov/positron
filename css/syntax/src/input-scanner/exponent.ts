import type { LatinLetterE } from "@positron/unicode";

import type { Digit } from "../shared/digit";
import type { Sign } from "../shared/sign";

/**
 * The {@link Exponent} type represents a lookahead starting a numeric
 * exponent (`E`/`e` followed by `Digit` or `[+-]` + `Digit`).
 *
 * @public
 */
export type Exponent =
  | [LatinLetterE, Digit] //
  | [LatinLetterE, Sign, Digit];
