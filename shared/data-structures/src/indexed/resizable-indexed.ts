import type { Indexed } from "@positron/utils";
import {
  assert,
  error,
  isIndexedLength,
  isTrue,
  MAX_INDEXED_LENGTH,
  never,
  template,
} from "@positron/utils";

import type { Sequence } from "../sequence/sequence";
import { AbstractResizable } from "../resizable/abstract-resizable";
import { sequence } from "../sequence/sequence";

import type { ResizableIndexedOptions } from "./resizable-indexed-options";

/**
 * The {@link ResizableIndexed} abstract class extends
 * {@link AbstractResizable} to manage validated bounds, progressive growth,
 * and reallocation of a {@link @positron/utils#Indexed} backing view.
 *
 * @typeParam TValue - The type of elements stored in the view.
 *
 * @typeParam TIndexed - The backing indexed collection type.
 *
 * @public
 */
export abstract class ResizableIndexed<
  TValue,
  TIndexed extends Indexed<TValue> = Indexed<TValue>,
> extends AbstractResizable<number> {
  /**
   * The {@link ResizableIndexed.maxSize} read-only property represents the
   * maximum number of elements allowed in this storage.
   */
  public override readonly maxSize: number;

  readonly #growSize: Sequence<number>;

  #indexed: TIndexed;

  /**
   * The {@link ResizableIndexed.indexed} read-only property returns the active
   * backing storage view.
   */
  protected get indexed(): TIndexed {
    return this.#indexed;
  }

  /**
   * The {@link ResizableIndexed} constructor validates size bounds, allocates
   * the initial {@link @positron/utils#Indexed} via `create`, and initializes
   * the growth sequence.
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
    const { growthStrategy, size } = options;
    const maxSize = options.maxSize ?? MAX_INDEXED_LENGTH;

    super({
      isValid: isIndexedLength,
      maxSize,
      size,
      comparator: (value1, value2) => value1 >= value2,
    });

    this.maxSize = maxSize;
    this.#indexed = create(size, maxSize);
    this.#growSize = sequence(size, (current) => {
      const next = Math.min(Math.trunc(growthStrategy(current)), maxSize);

      assert(next > current, isTrue, () =>
        error("The size did not increase", RangeError),
      );

      return this.resize(next);
    });
  }

  /**
   * Verifies that `index` is a valid zero-based index within `[0, size)`.
   */
  protected assertIndex(index: number, size: number): number {
    if (index >= size || index !== index >>> 0) {
      never(template`Index ${0} is out of bounds`(index), RangeError);
    }

    return index;
  }

  /**
   * Advances to the next size from the growth sequence and expands the active
   * backing storage view.
   */
  protected grow(): TIndexed {
    this.#growSize();

    return this.#indexed;
  }

  /**
   * The {@link ResizableIndexed.reallocate} abstract method expands `indexed`
   * to `nextSize` elements and returns the active storage view.
   *
   * @param indexed - The current storage view.
   *
   * @param nextSize - The target element count.
   *
   * @returns The active storage view after expansion.
   */
  protected abstract reallocate(indexed: TIndexed, nextSize: number): TIndexed;

  /**
   * The {@link ResizableIndexed.resize} method overrides
   * {@link AbstractResizable.resize} by validating `nextSize` and reallocating
   * the backing storage view.
   *
   * @param nextSize - The target element count.
   *
   * @returns The validated `nextSize` value.
   *
   * @throws `RangeError` If `nextSize` is invalid or exceeds
   * {@link ResizableIndexed.maxSize}.
   */
  protected override resize(nextSize: number): number {
    const next = super.resize(nextSize);

    this.#indexed = this.reallocate(this.#indexed, next);

    return next;
  }
}
