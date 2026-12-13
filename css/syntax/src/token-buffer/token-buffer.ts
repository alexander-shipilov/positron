import type { CodePoint } from "@positron/unicode";

import type { TokenValue } from "../token-value/token-value";

export interface TokenBuffer {
  readLength(index: number): number;

  updateToken(index: number, token: TokenValue): number;

  write(value: CodePoint): void;
  writeSequence(value: CodePoint): number;
  writeToken(value: TokenValue): number;
}
