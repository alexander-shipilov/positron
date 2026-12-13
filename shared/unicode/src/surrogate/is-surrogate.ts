import type { CodePoint } from "../code-point/code-point";

import { SURROGATE_END } from "./surrogate-end";
import { SURROGATE_START } from "./surrogate-start";

/**
 * The {@link isSurrogate} function determines whether the passed
 * `codePoint` is surrogate code point.
 *
 * @param codePoint - The code point to check.
 *
 * @returns `true` if `codePoint` is surrogate code point; `false` otherwise.
 *
 * @public
 */
export function isSurrogate(codePoint: CodePoint): boolean {
  return codePoint >= SURROGATE_START && codePoint <= SURROGATE_END;
}
