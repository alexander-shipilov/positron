import type { FlaggedToken } from "./flagged-token";
import type { Token } from "./token";

export type NonFlaggedToken = Exclude<Token, FlaggedToken>;
