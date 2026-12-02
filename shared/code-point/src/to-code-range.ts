import { error, isNumber, never } from "@positron/utils";

import type { Code } from "./code";
import type { CodeRange } from "./code-range";
import { toCode } from "./to-code";

/**
 * The {@link toCodeRange} function normalizes a {@link CodeRange} into a
 * validated `[start, end]` tuple of {@link Code} values.
 *
 * @param value - A single code point number or an inclusive `[start, end]`
 * tuple.
 *
 * @returns A validated `[start, end]` tuple where `start <= end`.
 *
 * @throws `RangeError` If either bound is not a valid {@link Code} or if
 * `start` is greater than `end`.
 *
 * @public
 */
export function toCodeRange(value: CodeRange): [Code, Code] {
  const start = toCode(isNumber(value) ? value : value[0]);
  const end = toCode(isNumber(value) ? value : value[1]);

  return start <= end
    ? [start, end]
    : never(error("`start` should be less than or equal to `end`", RangeError));
}
