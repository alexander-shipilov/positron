import type { Indexed } from "@positron/utils";
import { never } from "@positron/utils";

import type { RingBuffer } from "../buffer/ring-buffer";

import type { ResizableIndexedOptions } from "./resizable-indexed-options";
import { ResizableIndexed } from "./resizable-indexed";

/**
 * The {@link reverseSlice} function reverses elements of `indexed` in place
 * across the inclusive range `[start, end]`.
 *
 * @param indexed - The target indexed collection.
 *
 * @param start - The inclusive starting index.
 *
 * @param end - The inclusive ending index.
 *
 * @internal
 */
function reverseSlice<TValue>(
  indexed: Indexed<TValue>,
  start: number,
  end: number,
): void {
  let left = start;
  let right = end;
  let temp: TValue;

  while (left < right) {
    temp = indexed[left];
    indexed[left] = indexed[right];
    indexed[right] = temp;
    left += 1;
    right -= 1;
  }
}

/**
 * The {@link rotateToFront} function rotates `[0, count)` in place so the
 * element previously at `head` moves to index `0` without extra allocation.
 *
 * @param indexed - The resized backing storage view.
 *
 * @param head - The previous physical start index in `[0, count)`.
 *
 * @param count - The number of active elements before resizing.
 *
 * @internal
 */
function rotateToFront<TValue>(
  indexed: Indexed<TValue>,
  head: number,
  count: number,
): void {
  if (head === 0) {
    return;
  }

  reverseSlice(indexed, 0, head - 1);
  reverseSlice(indexed, head, count - 1);
  reverseSlice(indexed, 0, count - 1);
}

/**
 * The {@link IndexedRingBuffer} abstract class provides a base implementation
 * of {@link RingBuffer} backed by a {@link @positron/utils#Indexed}.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @typeParam TIndexed - The backing indexed collection type.
 *
 * @public
 */
export abstract class IndexedRingBuffer<
  TValue,
  TIndexed extends Indexed<TValue> = Indexed<TValue>,
>
  extends ResizableIndexed<TValue, TIndexed>
  implements RingBuffer<TValue>
{
  #head: number = 0;

  #size: number = 0;

  /**
   * {@inheritDoc Sized.size}
   */
  public override get size(): number {
    return this.#size;
  }

  /**
   * The {@link IndexedRingBuffer} constructor validates buffer size options,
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
   * {@inheritDoc RingBuffer.clear}
   */
  public clear(): void {
    this.#head = 0;
    this.#size = 0;
  }

  /**
   * {@inheritDoc Queue.dequeue}
   */
  public dequeue(): TValue {
    const { indexed } = this;
    const head = this.#head;

    if (this.#size === 0) {
      never("Ring buffer is empty", RangeError);
    }

    this.#head = (head + 1) % indexed.length;
    this.#size -= 1;

    if (this.#size === 0) {
      this.#head = 0;
    }

    return indexed[head];
  }

  /**
   * {@inheritDoc Queue.enqueue}
   */
  public enqueue(value: TValue): void {
    const oldLength = this.indexed.length;
    let { indexed } = this;

    if (this.#size === oldLength) {
      indexed = this.grow();
      rotateToFront(indexed, this.#head, oldLength);
      this.#head = 0;
    }

    indexed[(this.#head + this.#size) % indexed.length] = value;

    this.#size += 1;
  }

  /**
   * {@inheritDoc BufferLike.read}
   */
  public read(index: number): TValue {
    const { indexed } = this;
    const slot =
      (this.#head + this.assertIndex(index, this.#size)) % indexed.length;

    return indexed[slot];
  }

  /**
   * {@inheritDoc RingBuffer.update}
   */
  public update(index: number, value: TValue): void {
    const { indexed } = this;
    const slot =
      (this.#head + this.assertIndex(index, this.#size)) % indexed.length;

    indexed[slot] = value;
  }
}
