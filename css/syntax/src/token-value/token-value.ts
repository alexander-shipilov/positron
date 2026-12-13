import type { Nominal } from "@positron/utils";

import type { Token } from "../token/token";

export type TokenValue<TToken extends Token = Token> = Nominal<TToken, "Value">;
