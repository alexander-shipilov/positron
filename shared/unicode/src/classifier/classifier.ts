import { assert, error, isNumber, never, template } from "@positron/utils";

import type { CodePoint } from "../code-point/code-point";
import { CODE_POINT_ASCII_LIMIT } from "../code-point/code-point-ascii-limit";
import { CODE_POINT_LIMIT } from "../code-point/code-point-limit";
import { toCodePoint } from "../code-point/to-code-point";

import type { ClassifierMasks } from "./classifier-masks";
import type { ClassifierRange } from "./classifier-range";
import type { ClassifierRangeMap } from "./classifier-range-map";
import { isValidRangeMap } from "./internal/is-valid-range-map";

/**
 * The {@link Classifier} class compiles a {@link ClassifierRangeMap}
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
export class Classifier<TKey extends string> {
  /**
   * The {@link Classifier.MASKS} read-only property represents a mapping from
   * each classification category key to its assigned single-bit integer mask.
   */
  public readonly MASKS: ClassifierMasks<TKey>;

  readonly #ascii: Int32Array;

  readonly #nonAscii: Int32Array;

  readonly #nonAsciiMasks: number;

  /**
   * The {@link Classifier} constructor compiles `rangeMap` into
   * internal ASCII and non-ASCII bitmask lookup tables.
   *
   * @param rangeMap - A map of category keys to their code point ranges.
   *
   * @throws `RangeError` If `rangeMap` contains more than `32` entries or any
   * range bound is invalid.
   */
  public constructor(rangeMap: Readonly<ClassifierRangeMap<TKey>>) {
    assert(rangeMap, isValidRangeMap, () =>
      error(
        template`Expected at most 32 entries, got ${0}`(rangeMap.size),
        RangeError,
      ),
    );

    const [masks, pointMap] = this.buildMasksAndPointMap(rangeMap);
    const [ascii, asciiEndMask] = this.buildAsciiLookupTable(pointMap);
    const [nonAscii, nonAsciiMasks] = this.buildNonAsciiLookupTable(
      pointMap,
      asciiEndMask,
    );

    this.#ascii = ascii;
    this.#nonAscii = nonAscii;
    this.#nonAsciiMasks = nonAsciiMasks;
    this.MASKS = Object.freeze(masks);
  }

  /**
   * The {@link Classifier.matches} method determines whether `codePoint`
   * matches at least one bit in `mask`.
   *
   * @param codePoint - The Unicode {@link CodePoint} to check.
   *
   * @param mask - A single or combined bitmask from
   * {@link Classifier.MASKS}.
   *
   * @returns `true` if `codePoint` matches at least one bit in `mask`;
   * otherwise, `false`.
   */
  public matches(codePoint: CodePoint, mask: number): boolean {
    return codePoint >= CODE_POINT_ASCII_LIMIT
      ? this.matchesNonAscii(codePoint, mask)
      : this.matchesAscii(codePoint, mask);
  }

  /**
   * Builds the direct-indexed ASCII lookup table (`0x00..0x7F`) and returns it
   * paired with the active mask at `0x7F`.
   */
  private buildAsciiLookupTable(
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
  private buildMasksAndPointMap(
    rangeMap: Readonly<ClassifierRangeMap<TKey>>,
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
  private buildNonAsciiLookupTable(
    pointMap: ReadonlyMap<number, number>,
    startMask: number,
  ): [Int32Array, number] {
    const nonAscii: number[] = [];
    let nonAsciiMasks: number = 0;

    for (const [point, pointMask] of pointMap) {
      if (point >= CODE_POINT_ASCII_LIMIT && point < CODE_POINT_LIMIT) {
        nonAsciiMasks |= pointMask;
        nonAscii.push(point, pointMask);
      }
    }

    if (nonAscii[0] !== CODE_POINT_ASCII_LIMIT) {
      nonAsciiMasks |= startMask;
      nonAscii.unshift(CODE_POINT_ASCII_LIMIT, startMask);
    }

    nonAscii.push(CODE_POINT_LIMIT, 0);

    return [new Int32Array(nonAscii), nonAsciiMasks];
  }

  /**
   * Computes cumulative active bitmasks at every sorted boundary transition
   * in `deltaMap`.
   */
  private buildPointMap(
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
  private lookupNonAscii(codePoint: CodePoint): number {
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
   * Determines whether ASCII code point matches at least one bit in `mask`.
   */
  private matchesAscii(codePoint: CodePoint, mask: number): boolean {
    return (this.#ascii[codePoint] & mask) !== 0;
  }

  /**
   * Determines whether non-ASCII code point matches at least one bit in `mask`.
   */
  private matchesNonAscii(codePoint: CodePoint, mask: number): boolean {
    return (
      (this.#nonAsciiMasks & mask) !== 0 &&
      (this.lookupNonAscii(codePoint) & mask) !== 0
    );
  }

  /**
   * Normalizes a single code point or `[start, end]` tuple into a
   * validated `[start, end]` pair where `start <= end`.
   */
  private normalizeRange(range: ClassifierRange): [CodePoint, CodePoint] {
    const start = toCodePoint(isNumber(range) ? range : range[0]);
    const end = toCodePoint(isNumber(range) ? range : range[1]);

    return start <= end
      ? [start, end]
      : never("`start` should be less than or equal to `end`", RangeError);
  }
}
