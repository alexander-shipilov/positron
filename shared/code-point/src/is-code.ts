import { isSafeIntegerNumber } from "@positron/utils";

import type { Code } from "./code";
import { CODE_POINT_LIMIT } from "./code-point-limit";

/**
 * The {@link isCode} type-guard function determines whether the passed
 * `maybeCode` is a valid Unicode {@link Code} point
 * (`0 <= maybeCode < 0x110000`).
 *
 * @param maybeCode - The value to check.
 *
 * @returns `true` if `maybeCode` is a valid Unicode code point; otherwise,
 * `false`.
 *
 * @public
 */
export function isCode(maybeCode: unknown): maybeCode is Code {
  return (
    isSafeIntegerNumber(maybeCode) &&
    maybeCode >= 0 &&
    maybeCode < CODE_POINT_LIMIT
  );
}
