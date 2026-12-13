import type { BinaryData } from "../binary-data/binary-data";

import type { IndexedBinary } from "./indexed-binary";

/**
 * The {@link IndexedBinaryClass} type represents a constructor for creating a
 * {@link IndexedBinary} view backed by an {@link BinaryData}.
 *
 * @typeParam TValue - The element type stored in the view.
 *
 * @public
 */
export interface IndexedBinaryClass<TValue> {
  /**
   * Creates {@link IndexedBinary} objects.
   */
  new (length: number): IndexedBinary<TValue>;
  new <TData extends BinaryData>(buffer: TData): IndexedBinary<TValue, TData>;

  /**
   * The {@link IndexedBinaryClass.BYTES_PER_ELEMENT} read-only property
   * represents the size in bytes of each element in the view.
   */
  readonly BYTES_PER_ELEMENT: number;
}
