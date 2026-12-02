import { assert, debug, error, template } from "@positron/utils";

import type { Code } from "./code";
import { isCode } from "./is-code";

/**
 * The {@link toCode} function validates that `value` is a valid Unicode
 * code point and returns it narrowed to the nominal {@link Code} type.
 *
 * @param value - The numeric value to convert to a {@link Code}.
 *
 * @returns The validated {@link Code} value.
 *
 * @throws `RangeError` If `value` is not an integer within `[0, 0x10FFFF]`.
 *
 * @public
 */
export function toCode(value: number): Code {
  return assert(value, isCode, () =>
    error(template`${0} cannot be used as code`(debug(value)), RangeError),
  );
}
