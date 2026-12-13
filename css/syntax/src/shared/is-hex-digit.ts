import type { CodePoint } from "@positron/unicode";

import type { HexDigit } from "./hex-digit";
import { classifier } from "./classifier";

const { HEX_DIGIT } = classifier.MASKS;

export function isHexDigit(codePoint: CodePoint): codePoint is HexDigit {
  return classifier.matches(codePoint, HEX_DIGIT);
}
