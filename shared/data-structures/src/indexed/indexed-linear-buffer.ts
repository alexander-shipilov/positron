import type { Indexed } from "@positron/utils";

import type { LinearBuffer } from "../buffer/linear-buffer";

import type { ResizableIndexedOptions } from "./resizable-indexed-options";
import { ResizableIndexed } from "./resizable-indexed";

/**
 * The {@link IndexedLinearBuffer} abstract class provides a base
 * implementation of {@link LinearBuffer} backed by a
 * {@link @positron/utils#Indexed}.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @typeParam TIndexed - The backing indexed collection type.
 *
 * @public
 */
export abstract class IndexedLinearBuffer<
  TValue,
  TIndexed extends Indexed<TValue> = Indexed<TValue>,
>
  extends ResizableIndexed<TValue, TIndexed>
  implements LinearBuffer<TValue>
{
  #size: number = 0;

  /**
   * {@inheritDoc Sized.size}
   */
  public override get size(): number {
    return this.#size;
  }

  /**
   * The {@link IndexedLinearBuffer} constructor validates buffer size options,
   * allocates the initial {@link @positron/utils#Indexed} via `create`, and
   * initializes the growth sequence.
   *
   * @param create - Factory function creating the initial storage view for
   * the validated `size` and `maxSize`.
   *
   * @param options - Initial size, growth strategy, and optional maximum
   * size.
   *
   * @throws `RangeError` If `size` or `maxSize` is invalid, or if `size`
   * exceeds `maxSize`.
   */
  protected constructor(
    create: (size: number, maxSize: number) => TIndexed,
    options: ResizableIndexedOptions,
  ) {
    super(create, options);
  }

  /**
   * {@inheritDoc LinearBuffer.discardFrom}
   */
  public discardFrom(index: number): void {
    this.#size = this.assertIndex(index, this.#size);
  }

  /**
   * {@inheritDoc BufferLike.read}
   */
  public read(index: number): TValue {
    return this.indexed[this.assertIndex(index, this.#size)];
  }

  /**
   * {@inheritDoc LinearBuffer.update}
   */
  public update(index: number, value: TValue): void {
    this.indexed[this.assertIndex(index, this.#size)] = value;
  }

  /**
   * {@inheritDoc LinearBuffer.write}
   */
  public write(value: TValue): number {
    let { indexed } = this;

    if (this.#size === indexed.length) {
      indexed = this.grow();
    }

    indexed[this.#size] = value;

    return this.#size++;
  }
}
