import type { CodePoint } from "@positron/unicode";

import { getCharCodePoint } from "./get-char-code-point";

const LATIN_CAPITAL_U = getCharCodePoint("U");
const LATIN_CAPITAL_R = getCharCodePoint("R");
const LATIN_CAPITAL_L = getCharCodePoint("L");
const LATIN_SMALL_U = getCharCodePoint("u");
const LATIN_SMALL_R = getCharCodePoint("r");
const LATIN_SMALL_L = getCharCodePoint("l");

/**
 * @internal
 */
export function isUrlSequence(codePoints: CodePoint[]): boolean {
  return (
    codePoints.length >= 3 &&
    (codePoints[0] === LATIN_CAPITAL_U || codePoints[0] === LATIN_SMALL_U) &&
    (codePoints[1] === LATIN_CAPITAL_R || codePoints[1] === LATIN_SMALL_R) &&
    (codePoints[2] === LATIN_CAPITAL_L || codePoints[2] === LATIN_SMALL_L)
  );
}
