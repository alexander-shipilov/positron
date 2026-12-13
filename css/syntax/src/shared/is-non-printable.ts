import type { CodePoint } from "@positron/unicode";

import type { NonPrintable } from "./non-printable";
import { classifier } from "./classifier";

const { NON_PRINTABLE } = classifier.MASKS;

export function isNonPrintable(
  codePoint: CodePoint,
): codePoint is NonPrintable {
  return classifier.matches(codePoint, NON_PRINTABLE);
}
