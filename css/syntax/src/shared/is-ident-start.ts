import type { CodePoint } from "@positron/unicode";

import type { IdentStart } from "./ident-start";
import { classifier } from "./classifier";

const { IDENT_START } = classifier.MASKS;

export function isIdentStart(codePoint: CodePoint): codePoint is IdentStart {
  return classifier.matches(codePoint, IDENT_START);
}
