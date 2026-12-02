import type { Nominal } from "@positron/utils";

export type InvalidToken<TToken extends string = string> = Nominal<
  TToken,
  "invalid"
>;
