import type { BufferLike } from "./buffer-like";

/**
 * The {@link LinearBuffer} interface extends {@link BufferLike} with
 * sequential append and random-access update operations.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @public
 */
export interface LinearBuffer<TValue> extends BufferLike<TValue> {
  /**
   * The {@link LinearBuffer.update} method overwrites the element at the
   * specified written index.
   *
   * @param index - The zero-based element index to update.
   *
   * @param value - The new value to store.
   *
   * @throws `RangeError` If `index` is out of bounds (`index < 0` or
   * `index >= size`).
   */
  update(index: number, value: TValue): void;

  /**
   * The {@link LinearBuffer.write} method writes an element to the end of the
   * buffer.
   *
   * @param value - The value to write.
   *
   * @returns The zero-based index at which `value` was written.
   */
  write(value: TValue): number;
}
