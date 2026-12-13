/**
 * The {@link BinaryData} interface represents a fixed-length buffer
 * used for storing arbitrary raw binary data.
 *
 * @public
 */
export interface BinaryData {
  /**
   * The {@link BinaryData.byteLength} read-only property returns the
   * length (in bytes) of this binary data.
   */
  readonly byteLength: number;
}
