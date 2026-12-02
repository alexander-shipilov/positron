import { CODE_POINT_LIMIT } from "../code-point-limit";

import type { AsciiNonAsciiRanges } from "./ascii-non-ascii-ranges";
import { ASCII_POINT_LIMIT } from "./ascii-point-limit";

/**
 * The {@link getRanges} function performs a prefix-sum sweep over sorted
 * boundary deltas in `deltaMap` to produce the direct ASCII `Int32Array` table
 * and flat non-ASCII boundary `Int32Array` table.
 *
 * @param deltaMap - A map of code point positions to additive flag deltas.
 *
 * @returns The compiled {@link AsciiNonAsciiRanges} lookup structures.
 *
 * @internal
 */
export function getRanges(
  deltaMap: ReadonlyMap<number, number>,
): AsciiNonAsciiRanges {
  const ascii = new Int32Array(ASCII_POINT_LIMIT);
  const points: Map<number, number> = new Map();

  let flags = 0;

  for (const [code, delta] of [...deltaMap].sort(([c1], [c2]) => c1 - c2)) {
    flags += delta;
    points.set(code, flags);
  }

  flags = 0;

  for (let index = 0; index < ASCII_POINT_LIMIT; index++) {
    const indexFlags = points.get(index);

    if (indexFlags !== undefined) {
      flags = indexFlags;
      points.delete(index);
    }

    ascii[index] = flags;
  }

  points.delete(CODE_POINT_LIMIT);

  const nonAscii = new Int32Array((points.size + 2) * 2);
  let offset = 0;

  nonAscii[offset++] = ASCII_POINT_LIMIT;
  nonAscii[offset++] = flags;

  for (const [point, pointFlags] of points) {
    nonAscii[offset++] = point;
    nonAscii[offset++] = pointFlags;
  }

  nonAscii[offset++] = CODE_POINT_LIMIT;
  nonAscii[offset] = 0;

  return { ascii, nonAscii };
}
