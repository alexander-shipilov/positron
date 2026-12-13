import type { SequenceGenerator } from "../sequence/sequence-generator";

/**
 * The {@link IndexedBufferOptions} interface represents configuration
 * options for {@link IndexedBuffer}.
 *
 * @public
 */
export interface IndexedBufferOptions {
  /**
   * The {@link IndexedBufferOptions.growthStrategy} read-only property
   * specifies the growth strategy applied when the buffer runs out of
   * capacity.
   */
  readonly growthStrategy?: SequenceGenerator<number>;

  /**
   * The {@link IndexedBufferOptions.maxSize} read-only property
   * specifies the maximum number of elements the underlying resizable buffer
   * can grow to.
   */
  readonly maxSize?: number;

  /**
   * The {@link IndexedBufferOptions.size} read-only property specifies the
   * initial number of elements to allocate.
   */
  readonly size?: number;
}
