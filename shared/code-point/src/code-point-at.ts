import type { Nullish, Optional } from "@positron/utils";

import type { CodePoint } from "./code-point";

/**
 * The {@link codePointAt} function reads the Unicode {@link CodePoint} at
 * the zero-based UTF-16 code unit index `pos` in `str`.
 *
 * @param str - The source string to read from.
 *
 * @param pos - The zero-based UTF-16 code unit index in `str`.
 *
 * @returns The {@link CodePoint} at `pos`, or `null` if `pos` is out of
 * bounds.
 *
 * @public
 */
export function codePointAt(str: string, pos: number): Nullish<CodePoint> {
  const codePoint = str.codePointAt(pos) as Optional<CodePoint>;

  return codePoint === undefined ? null : codePoint;
}
