import type { CodePoint } from "@positron/unicode";
import { assert, isNonOptional } from "@positron/utils";

/**
 *
 */
export function getCharCodePoint(char: string): CodePoint {
  return assert(char.codePointAt(0), isNonOptional) as CodePoint;
}
