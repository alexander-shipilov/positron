import type { Type } from "./type";
import { TYPE } from "./type";

/**
 * The {@link typeOf} function returns the type of the passed `value`.
 *
 * This function acts the same way as the `typeof` operator, except for `null`,
 * for which it returns `"null"`.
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
 * @returns The {@link TYPE} member corresponding to `value`.
 *
 * @public
 */
export function typeOf(value: unknown): Type {
  return value === null ? TYPE.Null : typeof value;
}
