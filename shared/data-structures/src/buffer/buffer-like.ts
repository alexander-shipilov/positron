import type { Sized } from "../sized/sized";

/**
 * The {@link BufferLike} interface represents a read-only indexed storage
 * exposing element count bounds and random-access reading.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @public
 */
export interface BufferLike<TValue> extends Sized<number> {
  /**
   * The {@link BufferLike.maxSize} read-only property represents the maximum
   * number of elements that can be stored in this buffer.
   */
  readonly maxSize: number;

  /**
   * The {@link BufferLike.read} method returns the active element at the
   * specified zero-based index.
   *
   * @param index - The zero-based element index to read.
   *
   * @returns The value stored at `index`.
   *
   * @throws `RangeError` If `index` is out of bounds (`index < 0` or
   * `index >= size`).
   */
  read(index: number): TValue;
}
