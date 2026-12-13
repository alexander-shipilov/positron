import type { BufferLike } from "./buffer-like";

/**
 * The {@link LinearBuffer} interface extends {@link BufferLike} with
 * sequential append, random-access update, and tail rollback operations.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @public
 */
export interface LinearBuffer<TValue> extends BufferLike<TValue> {
  /**
   * The {@link LinearBuffer.discardFrom} method discards the element at
   * `index` and all subsequent written elements, reducing {@link Sized.size}
   * to `index`.
   *
   * @param index - The zero-based index of the first written element to
   * discard.
   *
   * @throws `RangeError` If `index` is out of bounds (`index < 0` or
   * `index >= size`).
   */
  discardFrom(index: number): void;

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
