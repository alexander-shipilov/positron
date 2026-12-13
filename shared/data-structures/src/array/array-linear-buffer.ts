import type { LinearBuffer } from "../buffer/linear-buffer";
import type { ResizableIndexedOptions } from "../indexed/resizable-indexed-options";
import { IndexedLinearBuffer } from "../indexed/indexed-linear-buffer";

/**
 * The {@link ArrayLinearBuffer} class implements {@link LinearBuffer} over
 * {@link IndexedLinearBuffer} backed by a standard JavaScript `Array`.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @public
 */
export class ArrayLinearBuffer<TValue>
  extends IndexedLinearBuffer<TValue, TValue[]>
  implements LinearBuffer<TValue>
{
  /**
   * The {@link ArrayLinearBuffer} constructor creates an empty array-backed
   * linear buffer.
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
