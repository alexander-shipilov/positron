import type { Nullish, Optional } from "@positron/utils";

import type { CodePoint } from "./code-point";

/**
 * The {@link codePointAt} function reads the Unicode {@link CodePoint} at
 * the zero-based UTF-16 code unit index `index` in `source`.
 *
 * @param source - The source string to read from.
 *
 * @param index - The zero-based UTF-16 code unit index in `source`.
 *
 * @returns The {@link CodePoint} at `index`, or `null` if `index` is out of
 * bounds.
 *
 * @public
 */
export function codePointAt(source: string, index: number): Nullish<CodePoint> {
  const codePoint = source.codePointAt(index) as Optional<CodePoint>;

  return codePoint === undefined ? null : codePoint;
}
