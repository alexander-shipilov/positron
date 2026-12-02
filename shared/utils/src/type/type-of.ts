import type { Type } from "@positron/types";

import { Types } from "./types";

/**
 * The {@link typeOf} function returns the type of the passed `value`.
 *
 * This function acts the same way as the `typeof` operator, except for `null`,
 * for which it returns {@link Types.Null}.
 *
 * @example
 * ```ts
 * import { typeOf } from "@positron/utils";
 *
 * console.log(typeOf(""));
 * // >> "string"
 *
 * console.log(typeOf(null));
 * // >> "null"
 * ```
 *
 * @param value - The value to inspect.
 *
 * @returns The {@link Types} member corresponding to `value`.
 *
 * @public
 */
export function typeOf(value: unknown): Type {
  return value === null ? Types.Null : typeof value;
}
