import type { BinaryData } from "./binary-data";

/**
 * The {@link ResizableBinaryData} interface represents a resizable buffer
 * used for storing arbitrary raw binary data
 *
 * @public
 */
export interface ResizableBinaryData extends BinaryData {
  /**
   * The {@link ResizableBinaryData.maxByteLength} read-only property
   * represents the maximum length (in bytes) that this data buffer can be
   * resized to.
   */
  readonly maxByteLength: number;

  /**
   * The {@link ResizableBinaryData.resize} method resizes this data buffer to
   * the specified size, in bytes.
   *
   * @throws TypeError If this data buffer is not resizable.
   *
   * @throws RangeError if `newLength` is larger than the `maxByteLength` of
   * this data buffer.
   */
  resize(newLength: number): void;
}
