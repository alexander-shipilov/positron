import type { Numeric } from "@positron/utils";

import type { ResizableBinaryData } from "../binary-data/resizable-binary-data";
import type { ResizableBinaryDataClass } from "../binary-data/resizable-binary-data-class";
import type { Buffer } from "../buffer/buffer";
import type { IndexedBinary } from "../indexed-binary/indexed-binary";
import type { IndexedBinaryClass } from "../indexed-binary/indexed-binary-class";
import type { IndexedBufferOptions } from "../indexed-buffer/indexed-buffer-options";
import { IndexedBuffer } from "../indexed-buffer/indexed-buffer";

/**
 * The {@link NumericBuffer} class implements {@link Buffer} interface.
 *
 * @typeParam TValue - The {@link @positron/utils#Numeric} element type stored
 * in the buffer.
 *
 * @public
 */
export class NumericBuffer<TValue extends Numeric = Numeric>
  extends IndexedBuffer<TValue, IndexedBinary<TValue, ResizableBinaryData>>
  implements Buffer<TValue>
{
  /**
   * The {@link NumericBuffer} constructor initializes a new buffer backed
   * by the given `TypedArray` view constructor.
   *
   * @param Indexed - The constructor to create binary indexed collection used
   * to view the underlying binary data.
   *
   * @param Binary - The constructor to create underlying binary data.
   *
   * @param options - Optional initial capacity, maximum capacity, and growth
   * strategy.
   *
   * @throws `RangeError` If `initialCapacity` or `maxCapacity` is invalid, or
   * if `initialCapacity` exceeds `maxCapacity`.
   */
  public constructor(
    Indexed: IndexedBinaryClass<TValue>,
    Binary: ResizableBinaryDataClass,
    options: Partial<IndexedBufferOptions> = {},
  ) {
    const bytesPerElement = Indexed.BYTES_PER_ELEMENT;

    super((size, maxSize) => {
      return new Indexed(
        new Binary(size * bytesPerElement, {
          maxByteLength: maxSize * bytesPerElement,
        }),
      );
    }, options);
  }

  /**
   * {@inheritDoc IndexedBuffer.resize}
   */
  protected override resize(
    indexed: IndexedBinary<TValue, ResizableBinaryData>,
    nextCapacity: number,
  ): IndexedBinary<TValue, ResizableBinaryData> {
    indexed.buffer.resize(nextCapacity * indexed.BYTES_PER_ELEMENT);

    return indexed;
  }
}
