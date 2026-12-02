import type { CodePointFlags } from "../code-point-flags";
import type { CodeRangeMap } from "../code-range-map";
import { toCodeRange } from "../to-code-range";

import type { AsciiNonAsciiRanges } from "./ascii-non-ascii-ranges";
import { getRanges } from "./get-ranges";

/**
 * The {@link getFlagsAndRanges} function assigns a unique bit mask to each
 * key in `ranges`, accumulates range boundary deltas, and builds the ASCII
 * and non-ASCII lookup tables.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @param ranges - A validated map of category keys to code point ranges.
 *
 * @returns An object containing the bitmask dictionary and compiled lookup
 * tables.
 *
 * @internal
 */
export function getFlagsAndRanges<TKey extends string>(
  ranges: Readonly<CodeRangeMap<TKey>>,
): AsciiNonAsciiRanges & { flags: Readonly<CodePointFlags<TKey>> } {
  const flags = {} as CodePointFlags<TKey>;
  const deltaMap = new Map<number, number>();

  for (const [index, [key, itemRanges]] of [...ranges].entries()) {
    const flag = 1 << index;

    flags[key] = flag;
    itemRanges.forEach((numberOrRange) => {
      const [start, end] = toCodeRange(numberOrRange);

      deltaMap.set(start, (deltaMap.get(start) ?? 0) + flag);
      deltaMap.set(end + 1, (deltaMap.get(end + 1) ?? 0) - flag);
    });
  }

  return { ...getRanges(deltaMap), flags };
}
