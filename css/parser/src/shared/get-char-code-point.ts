import type { CodePoint } from "@positron/unicode";
import { assertNonOptional } from "@positron/utils";

/**
 *
 */
export function getCharCodePoint(char: string): CodePoint {
  return assertNonOptional(char.codePointAt(0)) as CodePoint;
}
