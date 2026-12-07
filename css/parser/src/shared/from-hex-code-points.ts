import type { CodePoint } from "@positron/unicode";

import { toValidCodePoint } from "./to-valid-code-point";

export function fromHexCodePoints(codePoints: CodePoint[]): CodePoint {
  return toValidCodePoint(
    parseInt(String.fromCodePoint(...codePoints), 16) || 0,
  );
}
