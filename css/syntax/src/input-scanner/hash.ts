import type { NumberSign } from "@positron/unicode";

import type { Ident } from "../shared/ident";

import type { Escape } from "./escape";

export type Hash =
  | [NumberSign, ...Escape] //
  | [NumberSign, Ident];
