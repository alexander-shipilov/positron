import type { Numeric } from "@positron/utils";

import type { RingBuffer } from "../buffer/ring-buffer";
import type { IndexedBinary } from "../indexed/indexed-binary";
import type { IndexedBinaryClass } from "../indexed/indexed-binary-class";
import type { ResizableIndexedOptions } from "../indexed/resizable-indexed-options";
import { IndexedRingBuffer } from "../indexed/indexed-ring-buffer";

/**
 * The {@link LegacyNumericRingBuffer} class implements {@link RingBuffer}
 * backed by the given {@link IndexedBinary} view constructor.
 *
 * @typeParam TValue - The {@link @positron/utils#Numeric} element type stored
 * in the buffer.
 *
 * @public
 */
export class LegacyNumericRingBuffer<TValue extends Numeric = Numeric>
  extends IndexedRingBuffer<TValue, IndexedBinary<TValue>>
  implements RingBuffer<TValue>
{
  readonly #Indexed: IndexedBinaryClass<TValue>;

  /**
   * The {@link LegacyNumericRingBuffer} constructor initializes a new ring
   * buffer backed by an instance of `TypedArray`.
   *
   * @param Indexed - The constructor to create binary indexed collection used
   * to view the underlying binary data.
   *
   * @param options - Initial size, growth strategy, and optional maximum
   * size.
   *
   * @throws `RangeError` If `size` or `maxSize` is invalid, or if `size`
   * exceeds `maxSize`.
   */
  public constructor(
    Indexed: IndexedBinaryClass<TValue>,
    options: ResizableIndexedOptions,
  ) {
    super((size) => new Indexed(size), options);

    this.#Indexed = Indexed;
  }

  /**
   * {@inheritDoc ResizableIndexed.reallocate}
   */
  protected override reallocate(
    array: IndexedBinary<TValue>,
    nextSize: number,
  ): IndexedBinary<TValue> {
    const nextArray = new this.#Indexed(nextSize);

    nextArray.set(array);

    return nextArray;
  }
}
