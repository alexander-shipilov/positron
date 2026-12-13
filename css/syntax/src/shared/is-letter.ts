import type { CodePoint, LatinCapitalLetter } from "@positron/unicode";

const SMALL_OFFSET = 0x20;

export function isLetter(
  codePoint: CodePoint,
  capital: LatinCapitalLetter,
): boolean {
  return codePoint === capital || codePoint === capital + SMALL_OFFSET;
}
