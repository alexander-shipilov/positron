import type { NumericArray } from "./numeric-array";
import type { NumericValue } from "./numeric-value";

/**
 * The {@link NumericArrayCallback} type represents a function to execute
 * for each element.
 *
 * @public
 */
export type NumericArrayCallback = (
  value: NumericValue,
  index: number,
  array: NumericArray,
) => void;
