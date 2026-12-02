import type { NumericLike } from "@positron/types";

import { isNumber } from "./is-number";

/**
 * The {@link toNumber} function converts the passed {@link @positron/types#NumericLike}
 * `value` to the `number` type.
 *
 * @param value - The value to be converted.
 *
 * @returns The converted `number` value.
 *
 * @public
 */
export function toNumber(value: NumericLike): number {
  return isNumber(value) ? value : Number(value);
}
