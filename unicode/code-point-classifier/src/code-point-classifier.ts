import type { CodePoint } from "@positron/unicode-code-point";
import {
  CODE_POINT_ASCII_LIMIT,
  CODE_POINT_LIMIT,
  toCodePoint,
} from "@positron/unicode-code-point";
import { assert, error, isNumber, never, template } from "@positron/utils";

import type { CodePointMasks } from "./code-point-masks";
import type { CodePointRange } from "./code-point-range";
import type { CodePointRangeMap } from "./code-point-range-map";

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
   * The {@link CodePointClassifier} constructor compiles `ranges` into
   * internal ASCII and non-ASCII bitmask lookup tables.
   *
   * @param ranges - A map of category keys to their code point ranges.
   *
   * @throws `RangeError` If `ranges` contains more than `32` entries or any
   * range bound is invalid.
   */
  public constructor(ranges: Readonly<CodePointRangeMap<TKey>>) {
    assert(
      ranges,
      (map) => map.size <= 32,
      () =>
        error(
          template`Expected at most 32 entries, got ${0}`(ranges.size),
          RangeError,
        ),
    );

    const { ascii, masks, nonAscii } = this.compileRanges(ranges);

    this.#ascii = ascii;
    this.#nonAscii = nonAscii;
    this.masks = Object.freeze(masks);
  }

  /**
   * The {@link CodePointClassifier.getMask} method returns the combined
   * bitmask of all categories that contain `codePoint`.
   *
   * @param codePoint - The Unicode
   * {@link @positron/unicode-code-point#CodePoint} to classify.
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
   * {@link @positron/unicode-code-point#CodePoint} to check.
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
   * {@link @positron/unicode-code-point#CodePoint} to check.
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

  protected buildLookupTables(deltaMap: ReadonlyMap<number, number>): {
    ascii: Int32Array;
    nonAscii: Int32Array;
  } {
    const ascii = new Int32Array(CODE_POINT_ASCII_LIMIT);
    const points = new Map<number, number>();

    let currentMask = 0;

    for (const [code, delta] of [...deltaMap].sort(([c1], [c2]) => c1 - c2)) {
      currentMask += delta;
      points.set(code, currentMask);
    }

    currentMask = 0;

    for (let index = 0; index < CODE_POINT_ASCII_LIMIT; index++) {
      const indexMask = points.get(index);

      if (indexMask !== undefined) {
        currentMask = indexMask;
        points.delete(index);
      }

      ascii[index] = currentMask;
    }

    points.delete(CODE_POINT_LIMIT);

    const nonAscii = new Int32Array((points.size + 2) * 2);
    let offset = 0;

    nonAscii[offset++] = CODE_POINT_ASCII_LIMIT;
    nonAscii[offset++] = currentMask;

    for (const [point, pointMask] of points) {
      nonAscii[offset++] = point;
      nonAscii[offset++] = pointMask;
    }

    nonAscii[offset++] = CODE_POINT_LIMIT;
    nonAscii[offset] = 0;

    return { ascii, nonAscii };
  }

  protected compileRanges(ranges: Readonly<CodePointRangeMap<TKey>>): {
    ascii: Int32Array;
    masks: CodePointMasks<TKey>;
    nonAscii: Int32Array;
  } {
    const masks = {} as { [Key in TKey]: number };
    const deltaMap = new Map<number, number>();

    for (const [index, [key, itemRanges]] of [...ranges].entries()) {
      const mask = 1 << index;

      masks[key] = mask;

      for (const numberOrRange of itemRanges) {
        const [start, end] = this.normalizeRange(numberOrRange);

        deltaMap.set(start, (deltaMap.get(start) ?? 0) + mask);
        deltaMap.set(end + 1, (deltaMap.get(end + 1) ?? 0) - mask);
      }
    }

    return { ...this.buildLookupTables(deltaMap), masks };
  }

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
