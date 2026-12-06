import { isSafeIntegerNumber } from "@positron/utils";

import type { CodePoint } from "./code-point";
import { CODE_POINT_LIMIT } from "./code-point-limit";

/**
 * The {@link isCodePoint} type-guard function determines whether the passed
 * `maybeCodePoint` is a valid Unicode {@link CodePoint}
 * (`0 <= maybeCodePoint < 0x110000`).
 *
 * @param maybeCodePoint - The value to check.
 *
 * @returns `true` if `maybeCodePoint` is a valid Unicode code point;
 * otherwise, `false`.
 *
 * @public
 */
export function isCodePoint(
  maybeCodePoint: unknown,
): maybeCodePoint is CodePoint {
  return (
    isSafeIntegerNumber(maybeCodePoint) &&
    maybeCodePoint >= 0 &&
    maybeCodePoint < CODE_POINT_LIMIT
  );
}
