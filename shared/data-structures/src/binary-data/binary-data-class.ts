import type { BinaryData } from "./binary-data";

/**
 * The {@link BinaryDataClass} type represents a constructor for creating
 * {@link BinaryData} objects.
 *
 * @public
 */
export interface BinaryDataClass {
  /**
   * Creates {@link BinaryData} objects.
   *
   * @param length - The size, in bytes, of the binary data to create.
   */
  new (length: number): BinaryData;
}
