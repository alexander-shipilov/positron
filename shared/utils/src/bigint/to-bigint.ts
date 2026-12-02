import type { NumericLike } from "@positron/types";

import { isBigint } from "./is-bigint";

/**
 * The {@link toBigint} function converts the passed
 * {@link @positron/types#NumericLike} `value` to the `bigint` type.
 *
 * @param value - The value to be converted.
 *
 * @returns The converted `bigint` value.
 *
 * @public
 */
export function toBigint(value: NumericLike): bigint {
  return isBigint(value) ? value : BigInt(value);
}
