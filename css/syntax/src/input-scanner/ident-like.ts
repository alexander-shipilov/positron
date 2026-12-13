import type { HyphenMinus } from "@positron/unicode";

import type { IdentStart } from "../shared/ident-start";

import type { Escape } from "./escape";

/**
 * The {@link IdentLike} type represents a lookahead starting a CSS
 * identifier-like sequence (`IdentStart`, `--`, `-` + `IdentStart`/escape, or
 * valid escape).
 *
 * @public
 */
export type IdentLike =
  | Escape
  | [HyphenMinus, ...Escape]
  | [HyphenMinus, HyphenMinus]
  | [HyphenMinus, IdentStart]
  | [IdentStart];
