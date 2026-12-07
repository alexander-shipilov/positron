import type { CodePoint } from "./code-point";
import { CODE_POINT_BMP_LIMIT } from "./code-point-bmp-limit";

/**
 * The {@link getCodePointLength} function returns the number of UTF-16 code
 * units (`1` or `2`) required to encode `codePoint`.
 *
 * @param codePoint - The Unicode {@link CodePoint} to measure.
 *
 * @returns `2` if `codePoint >= 0x10000` (supplementary plane); otherwise, `1`.
 *
 * @public
 */
export function getCodePointLength(codePoint: CodePoint): number {
  return codePoint >= CODE_POINT_BMP_LIMIT ? 2 : 1;
}
