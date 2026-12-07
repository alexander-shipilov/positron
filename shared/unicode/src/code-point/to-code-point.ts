import { assert, debug, error, template } from "@positron/utils";

import type { CodePoint } from "./code-point";
import { isCodePoint } from "./is-code-point";

/**
 * The {@link toCodePoint} function validates that `value` is a valid Unicode
 * code point and returns it narrowed to the nominal {@link CodePoint} type.
 *
 * @param value - The numeric value to convert to a {@link CodePoint}.
 *
 * @returns The validated {@link CodePoint} value.
 *
 * @throws `RangeError` If `value` is not an integer within `[0, 0x10FFFF]`.
 *
 * @public
 */
export function toCodePoint(value: number): CodePoint {
  return assert(value, isCodePoint, () =>
    error(
      template`${0} cannot be used as code point`(debug(value)),
      RangeError,
    ),
  );
}
