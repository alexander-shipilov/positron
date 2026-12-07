import type { CodePoint } from "@positron/unicode";
import { CODE_POINT_LIMIT } from "@positron/unicode";

const SURROGATE_START = 0xd800;
const SURROGATE_END = 0xdfff;

export const REPLACEMENT = 0xfffd as CodePoint;

/**
 * The {@link toValidCodePoint} function returns `U+FFFD` if the passed
 * `codePoint` is not allowed codepoint or `U+0000` NULL or an isolated UTF-16
 * surrogate code point (`U+D800`–`U+DFFF`).
 *
 * @param codePoint - Non-negative integer value to convert.
 *
 * @returns The valid code point.
 *
 * @internal
 */
export function toValidCodePoint(codePoint: number): CodePoint {
  const isValid =
    (codePoint > 0 && codePoint < SURROGATE_START) ||
    (codePoint > SURROGATE_END && codePoint < CODE_POINT_LIMIT);

  return isValid ? (codePoint as CodePoint) : REPLACEMENT;
}
