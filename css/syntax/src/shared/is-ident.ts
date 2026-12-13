import type { CodePoint } from "@positron/unicode";

import type { Ident } from "./ident";
import { classifier } from "./classifier";

const { IDENT } = classifier.MASKS;

export function isIdent(codePoint: CodePoint): codePoint is Ident {
  return classifier.matches(codePoint, IDENT);
}
