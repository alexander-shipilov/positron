import type { Code } from "../code";

import type { NonAsciiRanges } from "./non-ascii-ranges";

/**
 * The {@link getFlagsNonAscii} function resolves the combined bitmask for a
 * non-ASCII {@link Code} (`>= 0x80`) via binary search over the flat
 * `[point, flags, ...]` pairs in `nonAscii`.
 *
 * @param nonAscii - The flat sorted typed array of `[point, flags]` pairs.
 *
 * @param code - The non-ASCII Unicode code point to look up.
 *
 * @returns The combined bitmask active at `code`.
 *
 * @internal
 */
export const getFlagsNonAscii = (
  nonAscii: NonAsciiRanges,
  code: Code,
): number => {
  let flags = 0;

  let lo = 0;
  let hi = (nonAscii.length >>> 1) - 1;

  while (lo <= hi) {
    const md = (lo + hi) >>> 1;
    const offset = md << 1;

    if (nonAscii[offset] <= code) {
      flags = nonAscii[offset + 1];
      lo = md + 1;
    } else {
      hi = md - 1;
    }
  }

  return flags;
};
