import type { ResizableBinaryData } from "./resizable-binary-data";
import type { ResizableBinaryDataOptions } from "./resizable-binary-data-options";

/**
 * The {@link ResizableBinaryDataClass} type represents a constructor for
 * creating {@link ResizableBinaryData} objects.
 *
 * @public
 */
export interface ResizableBinaryDataClass {
  /**
   * Creates {@link ResizableBinaryData} objects.
   *
   * @param length - The size, in bytes, of the binary data to create.
   *
   * @param options - An object, which contains {@link ResizableBinaryData}
   * options.
   */
  new (
    length: number,
    options: ResizableBinaryDataOptions,
  ): ResizableBinaryData;
}
