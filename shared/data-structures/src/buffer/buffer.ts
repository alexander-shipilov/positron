/**
 * The {@link Buffer} interface represents a sequential append storage with
 * random-access read and update operations over written elements.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @public
 */
export interface Buffer<TValue> {
  /**
   * The {@link Buffer.maxSize} read-only property represents the maximum number
   * of elements that can be stored in this buffer.
   */
  readonly maxSize: number;

  /**
   * The {@link Buffer.size} read-only property represents the number of
   * elements currently written to this buffer.
   */
  readonly size: number;

  /**
   * The {@link Buffer.discardFrom} method discards the element at `index` and
   * all subsequent written elements, reducing {@link Buffer.size} to `index`.
   *
   * @param index - The zero-based index of the first written element to
   * discard.
   *
   * @throws `RangeError` If `index` is out of bounds (`index < 0` or
   * `index >= size`).
   */
  discardFrom(index: number): void;

  /**
   * The {@link Buffer.read} method returns the element at the specified
   * written index.
   *
   * @param index - The zero-based element index to read.
   *
   * @returns The value stored at `index`.
   *
   * @throws `RangeError` If `index` is out of bounds (`index < 0` or
   * `index >= size`).
   */
  read(index: number): TValue;

  /**
   * The {@link Buffer.update} method overwrites the element at the specified
   * written index.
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
   * The {@link Buffer.write} method writes an element to the end of the
   * buffer.
   *
   * @param value - The value to write.
   *
   * @returns The zero-based index at which `value` was written.
   */
  write(value: TValue): number;
}
