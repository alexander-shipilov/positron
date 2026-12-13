import type { HyphenMinus, ReverseSolidus } from "@positron/unicode";

import type { IdentStart } from "./ident-start";

export type IdentLikeFirst = HyphenMinus | IdentStart | ReverseSolidus;
