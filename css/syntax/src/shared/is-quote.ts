import type { CodePoint } from "@positron/unicode";
import { APOSTROPHE, QUOTATION_MARK } from "@positron/unicode";

import type { Quote } from "./quote";

export function isQuote(codePoint: CodePoint): codePoint is Quote {
  return codePoint === APOSTROPHE || codePoint === QUOTATION_MARK;
}
