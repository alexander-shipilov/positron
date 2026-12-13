import type { CodePoint } from "@positron/unicode";

import type { TokenFlag } from "./token-flag/token-flag";
import type { TokenValue } from "./token-value/token-value";
import type { FlaggedToken } from "./token/flagged-token";
import type { NonFlaggedToken } from "./token/non-flagged-token";
import type { Token } from "./token/token";
import { TOKEN_FALSE_FLAG } from "./token-flag/token-false-flag";

export function encode<TToken extends NonFlaggedToken>(
  token: TToken,
  value: CodePoint,
): TokenValue<TToken>;
export function encode<TToken extends FlaggedToken>(
  token: TToken,
  value: CodePoint,
  flag: TokenFlag,
): TokenValue<TToken>;
export function encode<TToken extends Token>(
  token: TToken,
  value: CodePoint,
  flag: TokenFlag = TOKEN_FALSE_FLAG,
): TokenValue<TToken> {
  return ((token | value | flag) >>> 0) as TokenValue<TToken>;
}
