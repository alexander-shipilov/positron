import type { Indexed } from "@positron/utils";

import type { BinaryData } from "../binary-data/binary-data";

/**
 * The {@link IndexedBinary} interface represents a mutable, fixed-length
 * collection over a binary data.
 *
 * @typeParam TValue - The element type stored in the view.
 *
 * @typeParam TData - The buffer is used to store data.
 *
 * @public
 */
export interface IndexedBinary<
  TValue,
  TData extends BinaryData = BinaryData,
> extends Indexed<TValue> {
  /**
   * The {@link IndexedBinary.buffer} read-only property returns the underlying
   * {@link BinaryData} referenced by this view.
   */
  readonly buffer: TData;

  /**
   * The {@link IndexedBinary.byteLength} read-only property represents the
   * length in bytes of this indexed collection.
   */
  readonly byteLength: number;

  /**
   * The {@link IndexedBinary.BYTES_PER_ELEMENT} read-only property returns
   * the size in bytes of each element in the view.
   */
  readonly BYTES_PER_ELEMENT: number;

  /**
   * The {@link IndexedBinary.set} method stores multiple values in this
   * collection, reading input values from a specified array-like object.
   *
   * @param array - The source array to copy elements from.
   *
   * @param offset - The zero-based destination offset. Defaults to `0`.
   */
  set(array: ArrayLike<TValue>, offset?: number): void;
}
