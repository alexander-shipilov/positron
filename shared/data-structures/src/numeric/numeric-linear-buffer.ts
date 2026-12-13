import type { Numeric } from "@positron/utils";

import type { ResizableBinaryData } from "../binary/resizable-binary-data";
import type { ResizableBinaryDataClass } from "../binary/resizable-binary-data-class";
import type { LinearBuffer } from "../buffer/linear-buffer";
import type { IndexedBinary } from "../indexed/indexed-binary";
import type { IndexedBinaryClass } from "../indexed/indexed-binary-class";
import type { ResizableIndexedOptions } from "../indexed/resizable-indexed-options";
import { IndexedLinearBuffer } from "../indexed/indexed-linear-buffer";

/**
 * The {@link NumericLinearBuffer} class implements {@link LinearBuffer} over a
 * resizable binary backing store.
 *
 * @typeParam TValue - The {@link @positron/utils#Numeric} element type stored
 * in the buffer.
 *
 * @public
 */
export class NumericLinearBuffer<TValue extends Numeric = Numeric>
  extends IndexedLinearBuffer<
    TValue,
    IndexedBinary<TValue, ResizableBinaryData>
  >
  implements LinearBuffer<TValue>
{
  /**
   * The {@link NumericLinearBuffer} constructor initializes a new linear
   * buffer backed by the given `TypedArray` view constructor.
   *
   * @param Indexed - The constructor to create binary indexed collection used
   * to view the underlying binary data.
   *
   * @param Binary - The constructor to create underlying binary data.
   *
   * @param options - Initial size, growth strategy, and optional maximum
   * size.
   *
   * @throws `RangeError` If `size` or `maxSize` is invalid, or if `size`
   * exceeds `maxSize`.
   */
  public constructor(
    Indexed: IndexedBinaryClass<TValue>,
    Binary: ResizableBinaryDataClass,
    options: ResizableIndexedOptions,
  ) {
    const bytesPerElement = Indexed.BYTES_PER_ELEMENT;

    super(
      (size, maxSize) =>
        new Indexed(
          new Binary(size * bytesPerElement, {
            maxByteLength: maxSize * bytesPerElement,
          }),
        ),
      options,
    );
  }

  /**
   * {@inheritDoc ResizableIndexed.reallocate}
   */
  protected override reallocate(
    indexed: IndexedBinary<TValue, ResizableBinaryData>,
    nextSize: number,
  ): IndexedBinary<TValue, ResizableBinaryData> {
    indexed.buffer.resize(nextSize * indexed.BYTES_PER_ELEMENT);

    return indexed;
  }
}
