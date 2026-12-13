import type { CodePoint } from "@positron/unicode";

import type { Eof } from "./eof";
import { EOF } from "./eof";

export function isEof(codePoint: CodePoint): codePoint is Eof {
  return codePoint === EOF;
}
