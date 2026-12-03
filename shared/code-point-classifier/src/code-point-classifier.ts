import type { CodePoint } from "@positron/code-point";
import {
  CODE_POINT_ASCII_LIMIT,
  CODE_POINT_LIMIT,
  toCodePoint,
} from "@positron/code-point";
import { assert, error, isNumber, never, template } from "@positron/utils";

import type { CodePointMasks } from "./code-point-masks";
import type { CodePointRange } from "./code-point-range";
import type { CodePointRangeMap } from "./code-point-range-map";
import { isValidRangeMap } from "./internal/is-valid-range-map";

/**
 * The {@link CodePointClassifier} class compiles a {@link CodePointRangeMap}
 * into compact `Int32Array` bitmask lookup tables for fast Unicode code point
 * classification.
 *
 * @remarks
 * Up to `32` distinct classification keys are supported (one bit per key in
 * a 32-bit signed integer). ASCII code points (`< 0x80`) are resolved in
 * `O(1)` time via direct array indexing, while non-ASCII code points
 * (`>= 0x80`) use binary search over sorted boundary pairs.
 *
 * @typeParam TKey - The union of classification category keys.
 *
 * @public
 */
export class CodePointClassifier<TKey extends string> {
  /**
   * The {@link CodePointClassifier.masks} read-only property maps each
   * classification category key to its assigned single-bit integer mask.
   */
  public readonly masks: CodePointMasks<TKey>;

  readonly #ascii: Int32Array;

  readonly #nonAscii: Int32Array;

  /**
   * The {@link CodePointClassifier} constructor compiles `rangeMap` into
   * internal ASCII and non-ASCII bitmask lookup tables.
   *
   * @param rangeMap - A map of category keys to their code point ranges.
   *
   * @throws `RangeError` If `rangeMap` contains more than `32` entries or any
   * range bound is invalid.
   */
  public constructor(rangeMap: Readonly<CodePointRangeMap<TKey>>) {
    assert(rangeMap, isValidRangeMap, () =>
      error(
        template`Expected at most 32 entries, got ${0}`(rangeMap.size),
        RangeError,
      ),
    );

    const [masks, pointMap] = this.buildMasksAndPointMap(rangeMap);
    const [ascii, asciiEndMask] = this.buildAsciiLookupTable(pointMap);
    const nonAscii = this.buildNonAsciiLookupTable(pointMap, asciiEndMask);

    this.#ascii = ascii;
    this.#nonAscii = nonAscii;
    this.masks = Object.freeze(masks);
  }

  /**
   * The {@link CodePointClassifier.getMask} method returns the combined
   * bitmask of all categories that contain `codePoint`.
   *
   * @param codePoint - The Unicode
   * {@link @positron/code-point#CodePoint} to classify.
   *
   * @returns The combined 32-bit integer mask active at `codePoint`.
   */
  public getMask(codePoint: CodePoint): number {
    return codePoint >= CODE_POINT_ASCII_LIMIT
      ? this.lookupNonAscii(codePoint)
      : this.#ascii[codePoint];
  }

  /**
   * The {@link CodePointClassifier.has} method determines whether `codePoint`
   * belongs to the category identified by `key`.
   *
   * @param codePoint - The Unicode
   * {@link @positron/code-point#CodePoint} to check.
   *
   * @param key - The classification category key.
   *
   * @returns `true` if `codePoint` belongs to `key`; otherwise, `false`.
   */
  public has(codePoint: CodePoint, key: TKey): boolean {
    return (this.getMask(codePoint) & this.masks[key]) !== 0;
  }

  /**
   * The {@link CodePointClassifier.matches} method determines whether
   * `codePoint` matches at least one bit in `mask`.
   *
   * @param codePoint - The Unicode
   * {@link @positron/code-point#CodePoint} to check.
   *
   * @param mask - A single or combined bitmask from
   * {@link CodePointClassifier.masks}.
   *
   * @returns `true` if `(this.getMask(codePoint) & mask) !== 0`; otherwise,
   * `false`.
   */
  public matches(codePoint: CodePoint, mask: number): boolean {
    return (this.getMask(codePoint) & mask) !== 0;
  }

  /**
   * Builds the direct-indexed ASCII lookup table (`0x00..0x7F`) and returns it
   * paired with the active mask at `0x7F`.
   */
  protected buildAsciiLookupTable(
    pointMap: ReadonlyMap<number, number>,
  ): [table: Int32Array, endMask: number] {
    const ascii = new Int32Array(CODE_POINT_ASCII_LIMIT);

    let currentMask = 0;

    for (let index = 0; index < CODE_POINT_ASCII_LIMIT; index++) {
      const indexMask = pointMap.get(index);

      if (indexMask != null) {
        currentMask = indexMask;
      }

      ascii[index] = currentMask;
    }

    return [ascii, currentMask];
  }

  /**
   * Assigns a single-bit mask to each key in `rangeMap` and accumulates range
   * boundary transitions into a sorted point map.
   */
  protected buildMasksAndPointMap(
    rangeMap: Readonly<CodePointRangeMap<TKey>>,
  ): [
    masks: Readonly<{ [Key in TKey]: number }>,
    pointMap: ReadonlyMap<number, number>,
  ] {
    const masks = {} as { [Key in TKey]: number };
    const deltaMap = new Map<number, number>();

    for (const [index, [key, itemRanges]] of [...rangeMap].entries()) {
      const mask = 1 << index;

      masks[key] = mask;

      for (const numberOrRange of itemRanges) {
        const [start, end] = this.normalizeRange(numberOrRange);

        deltaMap.set(start, (deltaMap.get(start) ?? 0) + mask);
        deltaMap.set(end + 1, (deltaMap.get(end + 1) ?? 0) - mask);
      }
    }

    return [masks, this.buildPointMap(deltaMap)];
  }

  /**
   * Builds a flat sorted typed array of `[point, mask]` boundary pairs for
   * non-ASCII code points (`>= 0x80`).
   */
  protected buildNonAsciiLookupTable(
    pointMap: ReadonlyMap<number, number>,
    startMask: number,
  ): Int32Array {
    const nonAscii: number[] = [];

    for (const [point, pointMask] of pointMap) {
      if (point >= CODE_POINT_ASCII_LIMIT && point < CODE_POINT_LIMIT) {
        nonAscii.push(point, pointMask);
      }
    }

    if (nonAscii[0] !== CODE_POINT_ASCII_LIMIT) {
      nonAscii.unshift(CODE_POINT_ASCII_LIMIT, startMask);
    }

    nonAscii.push(CODE_POINT_LIMIT, 0);

    return new Int32Array(nonAscii);
  }

  /**
   * Computes cumulative active bitmasks at every sorted boundary transition
   * in `deltaMap`.
   */
  protected buildPointMap(
    deltaMap: ReadonlyMap<number, number>,
  ): ReadonlyMap<number, number> {
    const pointMap = new Map<number, number>();

    let currentMask = 0;

    for (const [code, delta] of [...deltaMap].sort(([c1], [c2]) => c1 - c2)) {
      currentMask += delta;
      pointMap.set(code, currentMask);
    }

    return pointMap;
  }

  /**
   * Resolves the combined bitmask for a non-ASCII code point (`>= 0x80`) via
   * binary search over `#nonAscii`.
   */
  protected lookupNonAscii(codePoint: CodePoint): number {
    const nonAscii = this.#nonAscii;
    let mask = 0;
    let lo = 0;
    let hi = (nonAscii.length >>> 1) - 1;

    while (lo <= hi) {
      const md = (lo + hi) >>> 1;
      const offset = md << 1;

      if (nonAscii[offset] <= codePoint) {
        mask = nonAscii[offset + 1];
        lo = md + 1;
      } else {
        hi = md - 1;
      }
    }

    return mask;
  }

  /**
   * Normalizes a single code point or `[start, end]` tuple into a validated
   * `[start, end]` pair where `start <= end`.
   */
  protected normalizeRange(range: CodePointRange): [CodePoint, CodePoint] {
    const start = toCodePoint(isNumber(range) ? range : range[0]);
    const end = toCodePoint(isNumber(range) ? range : range[1]);

    return start <= end
      ? [start, end]
      : never(
          error("`start` should be less than or equal to `end`", RangeError),
        );
  }
}
