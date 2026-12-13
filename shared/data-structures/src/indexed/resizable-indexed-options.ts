import type { SequenceGenerator } from "../sequence/sequence-generator";

/**
 * The {@link ResizableIndexedOptions} interface represents configuration
 * options for {@link ResizableIndexed}.
 *
 * @public
 */
export interface ResizableIndexedOptions {
  /**
   * The {@link ResizableIndexedOptions.growthStrategy} read-only property
   * specifies the step function applied when expanding the backing storage.
   */
  readonly growthStrategy: SequenceGenerator<number>;

  /**
   * The {@link ResizableIndexedOptions.maxSize} read-only property specifies
   * the maximum number of elements allowed in the backing storage.
   */
  readonly maxSize?: number;

  /**
   * The {@link ResizableIndexedOptions.size} read-only property specifies the
   * initial number of elements to allocate.
   */
  readonly size: number;
}
