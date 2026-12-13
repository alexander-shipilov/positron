import type { FullStop } from "@positron/unicode";

import type { Digit } from "../shared/digit";
import type { Sign } from "../shared/sign";

/**
 * The {@link Numeric} type represents a lookahead starting a CSS numeric
 * token: `Digit`, `.` + `Digit`, `[+-]` + `Digit`, or `[+-]` + `.` + `Digit`.
 *
 * @public
 */
export type Numeric =
  | [Digit] //
  | [FullStop, Digit]
  | [Sign, Digit]
  | [Sign, FullStop, Digit];
