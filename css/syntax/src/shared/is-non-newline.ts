import type { CodePoint } from "@positron/unicode";
import { LINE_FEED } from "@positron/unicode";

import type { NonNewline } from "./non-newline";

export function isNonNewline(codePoint: CodePoint): codePoint is NonNewline {
  return codePoint !== LINE_FEED;
}
