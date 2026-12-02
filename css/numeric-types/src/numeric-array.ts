import type { NumericArrayCallback } from "./numeric-array-callback";
import type { NumericValue } from "./numeric-value";

/**
 * The {@link NumericArray} interface represents an iterable of
 * {@link NumericValue}-based objects.
 *
 * @remarks
 * An object of this type is used to represent the operands of a mathematical
 * operation in the values property of {@link MathSum},
 * {@link MathProduct}, {@link MathMin}, and {@link MathMax}.
 *
 * The items can be accessed by index (`array[0]`), and as an iterable it can
 * be used with a `for...of` loop or the spread syntax.
 *
 * @public
 */
export interface NumericArray {
  /**
   * The `NumericArray[n]` read-only index property returns the
   * {@link NumericValue} at the specified zero-based `n` index.
   */
  readonly [n: number]: NumericValue;

  /**
   * The {@link NumericArray.length} read-only property returns the number of
   * items in the object.
   */
  readonly length: number;

  /**
   * The `NumericArray[Symbol.iterator]` method returns an iterator over
   * the {@link NumericValue} items in this array.
   */
  [Symbol.iterator](): ArrayIterator<NumericValue>;

  /**
   * The {@link NumericArray.entries} method returns an iterator of
   * `[index, value]` pairs for each item in this array.
   */
  entries(): ArrayIterator<[number, NumericValue]>;

  /**
   * The {@link NumericArray.forEach} method executes a provided function
   * once for each item in the object.
   *
   * @param callback - The function to execute for each element.
   *
   * @param thisArg - Value to use as `this` when executing `callback`.
   */
  forEach(callback: NumericArrayCallback, thisArg?: unknown): void;

  /**
   * The {@link NumericArray.keys} method returns an iterator of indices
   * for each item in this array.
   */
  keys(): ArrayIterator<number>;

  /**
   * The {@link NumericArray.values} method returns an iterator of values
   * for each item in this array.
   */
  values(): ArrayIterator<NumericValue>;
}
