import type { Indexed } from "@positron/utils";
import {
  assert,
  error,
  isIndexedLength,
  isIndexNumber,
  isTrue,
  never,
  template,
} from "@positron/utils";

import type { Buffer } from "../buffer/buffer";
import type { Sequence } from "../sequence/sequence";
import { sequence } from "../sequence/sequence";

import type { IndexedBufferOptions } from "./indexed-buffer-options";
import { INDEXED_BUFFER_DEFAULT_SIZE } from "./indexed-buffer-default-size";
import { INDEXED_BUFFER_MAX_SIZE } from "./indexed-buffer-max-size";

const DEFAULT_GROWTH_FACTOR = 1.5;

/**
 * Asserts that `index` is a valid index within `[0, size)`.
 */
function assertIndex(index: number, size: number): number {
  if (index >= size || !isIndexNumber(index)) {
    never(template`Index ${0} is out of bounds`(index), RangeError);
  }

  return index;
}

/**
 * The {@link IndexedBuffer} abstract class provides a base
 * implementation of {@link Buffer} backed by a {@link @positron/utils#Indexed}.
 *
 * @typeParam TValue - The type of elements stored in the buffer.
 *
 * @public
 */
export abstract class IndexedBuffer<
  TValue,
  TIndexed extends Indexed<TValue> = Indexed<TValue>,
> implements Buffer<TValue> {
  /**
   * {@inheritDoc Buffer.maxSize}
   */
  public readonly maxSize: number;

  readonly #growSize: Sequence<number>;

  #indexed: TIndexed;

  #size: number = 0;

  /**
   * {@inheritDoc Buffer.size}
   */
  public get size(): number {
    return this.#size;
  }

  /**
   * The {@link IndexedBuffer} constructor validates buffer
   * size options, allocates the initial {@link @positron/utils#Indexed}
   * via `create`, and initializes the growth strategy.
   *
   * @param create - Factory function creating the initial storage view
   * for the validated `size` and `maxSize`.
   *
   * @param options - Optional initial size, maximum size, and growth
   * strategy.
   *
   * @throws `RangeError` If `size` or `maxSize` is invalid, or
   * if `size` exceeds `maxSize`.
   */
  protected constructor(
    create: (size: number, maxSize: number) => TIndexed,
    options: IndexedBufferOptions,
  ) {
    const size = options.size ?? INDEXED_BUFFER_DEFAULT_SIZE;
    const maxSize = options.maxSize ?? INDEXED_BUFFER_MAX_SIZE;

    const growthStrategy =
      options.growthStrategy ?? ((current) => current * DEFAULT_GROWTH_FACTOR);

    assert(size, isIndexedLength, () =>
      error("Invalid initial size", RangeError),
    );

    assert(maxSize, isIndexedLength, () =>
      error("Invalid max size", RangeError),
    );

    assert(maxSize >= size, isTrue, () =>
      error("Initial size cannot exceed maximum size", RangeError),
    );

    this.maxSize = maxSize;
    this.#indexed = create(size, maxSize);

    this.#growSize = sequence(size, (current) => {
      const next = Math.min(Math.trunc(growthStrategy(current)), maxSize);

      assert(next > current, isTrue, () =>
        error("The size did not increase", RangeError),
      );
      assert(next <= maxSize, isTrue, () =>
        error("Maximum size exceeded", RangeError),
      );

      return next;
    });
  }

  /**
   * {@inheritDoc Buffer.discardFrom}
   */
  public discardFrom(index: number): void {
    assertIndex(index, this.#size);

    this.#size = index;
  }

  /**
   * {@inheritDoc Buffer.read}
   */
  public read(index: number): TValue {
    return this.#indexed[assertIndex(index, this.#size)];
  }

  /**
   * {@inheritDoc Buffer.update}
   */
  public update(index: number, value: TValue): void {
    this.#indexed[assertIndex(index, this.#size)] = value;
  }

  /**
   * {@inheritDoc Buffer.write}
   */
  public write(value: TValue): number {
    let indexed = this.#indexed;

    if (this.#size === indexed.length) {
      indexed = this.#indexed = this.resize(indexed, this.#growSize());
    }

    indexed[this.#size] = value;

    return this.#size++;
  }

  /**
   * The {@link IndexedBuffer.resize} abstract method expands
   * `indexed` to `nextSize` elements and returns the active storage view.
   */
  protected abstract resize(indexed: TIndexed, nextSize: number): TIndexed;
}
