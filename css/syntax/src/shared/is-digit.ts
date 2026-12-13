import type { CodePoint } from "@positron/unicode";

import type { Digit } from "./digit";
import { classifier } from "./classifier";

const { DIGIT } = classifier.MASKS;

export function isDigit(codePoint: CodePoint): codePoint is Digit {
  return classifier.matches(codePoint, DIGIT);
}
