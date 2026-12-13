import type { RingBuffer } from "../buffer/ring-buffer";
import type { ResizableIndexedOptions } from "../indexed/resizable-indexed-options";
import { IndexedRingBuffer } from "../indexed/indexed-ring-buffer";

/**
 * The {@link ArrayRingBuffer} class implements {@link RingBuffer} over
 * {@link IndexedRingBuffer} backed by a standard JavaScript `Array`.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @public
 */
export class ArrayRingBuffer<TValue>
  extends IndexedRingBuffer<TValue, TValue[]>
  implements RingBuffer<TValue>
{
  /**
   * The {@link ArrayRingBuffer} constructor creates an empty circular
   * array-backed buffer.
   *
   * @param options - Initial size, growth strategy, and optional maximum
   * size.
   *
   * @throws `RangeError` If `size` or `maxSize` is invalid, or if `size`
   * exceeds `maxSize`.
   */
  public constructor(options: ResizableIndexedOptions) {
    super((size) => new Array<TValue>(size), options);
  }

  /**
   * {@inheritDoc ResizableIndexed.reallocate}
   */
  protected override reallocate(indexed: TValue[], nextSize: number): TValue[] {
    indexed.length = nextSize;

    return indexed;
  }
}
