import type { Numeric } from "@positron/utils";

import type { Buffer } from "../buffer/buffer";
import type { IndexedBinary } from "../indexed-binary/indexed-binary";
import type { IndexedBinaryClass } from "../indexed-binary/indexed-binary-class";
import type { IndexedBufferOptions } from "../indexed-buffer/indexed-buffer-options";
import { IndexedBuffer } from "../indexed-buffer/indexed-buffer";

/**
 * The {@link NumericBuffer} constructor initializes a new buffer backed
 * by the given {@link IndexedBinary} view constructor.
 *
 * @typeParam TValue - The {@link @positron/utils#Numeric} element type stored
 * in the buffer.
 *
 * @public
 */
export class LegacyNumericBuffer<TValue extends Numeric = Numeric>
  extends IndexedBuffer<TValue, IndexedBinary<TValue>>
  implements Buffer<TValue>
{
  readonly #Indexed: IndexedBinaryClass<TValue>;

  /**
   * The {@link LegacyNumericBuffer} constructor initializes a new buffer
   * backed by an instance of `TypedArray`.
   *
   * @param Indexed - The constructor to create binary indexed collection used
   * to view the underlying binary data.
   *
   * @param options - Optional initial capacity, maximum capacity, and growth
   * strategy.
   *
   * @throws `RangeError` If `initialCapacity` or `maxCapacity` is invalid, or
   * if `initialCapacity` exceeds `maxCapacity`.
   */
  public constructor(
    Indexed: IndexedBinaryClass<TValue>,
    options: Partial<IndexedBufferOptions> = {},
  ) {
    super((size) => new Indexed(size), options);

    this.#Indexed = Indexed;
  }

  /**
   * {@inheritDoc IndexedBuffer.resize}
   */
  protected override resize(
    array: IndexedBinary<TValue>,
    nextCapacity: number,
  ): IndexedBinary<TValue> {
    const nextArray = new this.#Indexed(nextCapacity);

    nextArray.set(array);

    return nextArray;
  }
}
