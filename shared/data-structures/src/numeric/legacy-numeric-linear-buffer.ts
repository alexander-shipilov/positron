import type { Numeric } from "@positron/utils";

import type { LinearBuffer } from "../buffer/linear-buffer";
import type { IndexedBinary } from "../indexed/indexed-binary";
import type { IndexedBinaryClass } from "../indexed/indexed-binary-class";
import type { ResizableIndexedOptions } from "../indexed/resizable-indexed-options";
import { IndexedLinearBuffer } from "../indexed/indexed-linear-buffer";

/**
 * The {@link LegacyNumericLinearBuffer} class implements {@link LinearBuffer}
 * backed by the given {@link IndexedBinary} view constructor.
 *
 * @typeParam TValue - The {@link @positron/utils#Numeric} element type stored
 * in the buffer.
 *
 * @public
 */
export class LegacyNumericLinearBuffer<TValue extends Numeric = Numeric>
  extends IndexedLinearBuffer<TValue, IndexedBinary<TValue>>
  implements LinearBuffer<TValue>
{
  readonly #Indexed: IndexedBinaryClass<TValue>;

  /**
   * The {@link LegacyNumericLinearBuffer} constructor initializes a new linear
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
    const nextIndexed = new this.#Indexed(nextSize);

    nextIndexed.set(array);

    return nextIndexed;
  }
}
