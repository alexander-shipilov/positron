import type { CodePoint } from "@positron/unicode";

import type { Whitespace } from "./whitespace";
import { classifier } from "./classifier";

const { WHITESPACE } = classifier.MASKS;

export function isWhitespace(codePoint: CodePoint): codePoint is Whitespace {
  return classifier.matches(codePoint, WHITESPACE);
}
