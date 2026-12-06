import type { CodePoint } from "@positron/unicode";

const SURROGATE_START = 0xd800;
const SURROGATE_END = 0xdfff;

/**
 * The {@link isNullOrSurrogate} predicate checks whether `codePoint` is
 * `U+0000` NULL or an isolated UTF-16 surrogate code point
 * (`U+D800`–`U+DFFF`).
 *
 * @param codePoint - The Unicode {@link @positron/unicode#CodePoint} to check.
 *
 * @returns `true` if `codePoint` is `0` or within `[0xD800, 0xDFFF]`;
 * otherwise, `false`.
 *
 * @internal
 */
export function isNullOrSurrogate(codePoint: CodePoint): boolean {
  return (
    codePoint === 0 ||
    (codePoint >= SURROGATE_START && codePoint <= SURROGATE_END)
  );
}
