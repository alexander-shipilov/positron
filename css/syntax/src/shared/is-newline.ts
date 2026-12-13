import type { CodePoint } from "@positron/unicode";
import { LINE_FEED } from "@positron/unicode";

import type { Newline } from "./newline";

export function isNewline(codePoint: CodePoint): codePoint is Newline {
  return codePoint === LINE_FEED;
}
