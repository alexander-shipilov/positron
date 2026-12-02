import { assert, error, template } from "@positron/utils";

import type { Code } from "./code";
import type { CodePointFlags } from "./code-point-flags";
import type { CodeRangeMap } from "./code-range-map";
import { ASCII_POINT_LIMIT } from "./internal/ascii-point-limit";
import { getFlagsAndRanges } from "./internal/get-flags-and-ranges";
import { getFlagsNonAscii } from "./internal/get-flags-non-ascii";
import { isValidRangeMap } from "./internal/is-valid-range-map";

/**
 * The {@link compileCodePointFlags} function compiles a {@link CodeRangeMap}
 * into a bitmask lookup table and returns a `[flags, getFlags]` tuple.
 *
 * @remarks
 * Up to `32` distinct classification keys are supported (one bit per key in a
 * 32-bit signed integer). ASCII code points (`< 0x80`) are resolved in `O(1)`
 * time via direct array indexing, while non-ASCII code points (`>= 0x80`) use
 * binary search over compressed range boundaries.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @param ranges - A map of category keys to their code point ranges.
 *
 * @returns A tuple containing the bitmask dictionary and a lookup function
 * that computes the combined bitmask for a given {@link Code}.
 *
 * @throws `RangeError` If `ranges` contains more than `32` entries or any
 * range bound is invalid.
 *
 * @public
 */
export function compileCodePointFlags<TKey extends string>(
  ranges: Readonly<CodeRangeMap<TKey>>,
): [CodePointFlags<TKey>, (code: Code) => number] {
  const { ascii, flags, nonAscii } = getFlagsAndRanges(
    assert(ranges, isValidRangeMap, () =>
      error(
        template`Expected at most 32 entries, got ${0}`(ranges.size),
        RangeError,
      ),
    ),
  );

  const getFlags = (code: Code): number =>
    code >= ASCII_POINT_LIMIT ? getFlagsNonAscii(nonAscii, code) : ascii[code];

  return [flags, getFlags];
}
