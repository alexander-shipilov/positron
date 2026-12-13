import type { CodePoint } from "@positron/unicode";
import { HYPHEN_MINUS, PLUS_SIGN } from "@positron/unicode";

import type { Sign } from "./sign";

/**
 * @public
 */
export function isSign(codePoint: CodePoint): codePoint is Sign {
  return codePoint === HYPHEN_MINUS || codePoint === PLUS_SIGN;
}
