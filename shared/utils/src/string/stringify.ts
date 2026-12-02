import type { StringLike } from "@positron/types";

import { isString } from "./is-string";

/**
 * The {@link stringify} function converts the passed
 * {@link @positron/types#StringLike} `stringLike` to the `string` type.
 *
 * @param stringLike - The value to be converted.
 *
 * @returns The converted `string` value.
 *
 * @public
 */
export function stringify(stringLike: StringLike): string {
  return isString(stringLike) ? stringLike : String(stringLike);
}
