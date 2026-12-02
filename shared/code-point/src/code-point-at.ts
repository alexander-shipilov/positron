import type { Nullish, Optional } from "@positron/utils";

import type { Code } from "./code";
import type { CodePoint } from "./code-point";

/**
 * The {@link codePointAt} function reads the Unicode code point at `pos` in
 * `string` and instantiates a {@link CodePoint} object using `factory`.
 *
 * @typeParam TInstance - The type of {@link CodePoint} instance created by
 * `factory`.
 *
 * @param string - The source string to read from.
 *
 * @param pos - The zero-based UTF-16 code unit index in `string`.
 *
 * @param factory - A factory function that constructs a `TInstance` from a
 * validated {@link Code}.
 *
 * @returns A `TInstance` for the code point at `pos`, or `null` if `pos` is
 * out of range.
 *
 * @public
 */
export function codePointAt<TInstance extends CodePoint>(
  string: string,
  pos: number,
  factory: (value: Code) => TInstance,
): Nullish<TInstance> {
  const code = string.codePointAt(pos) as Optional<Code>;

  return code === undefined ? null : factory(code);
}
