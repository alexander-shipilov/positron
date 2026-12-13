import { never } from "@positron/utils";

import type { Size } from "../sized/size";
import type { Sized } from "../sized/sized";

import type { ResizableOptions } from "./resizable-options";

/**
 * The {@link assertSize} function verifies that `value` satisfies
 * `options.isValid` and, when `options.maxSize` is non-optional, is comparable
 * with and does not exceed `options.maxSize`.
 *
 * @typeParam TSize - The non-optional size value type.
 *
 * @param value - The candidate size value to validate.
 *
 * @param options - The validated resizable configuration.
 *
 * @throws `RangeError` If `value` is invalid, incomparable with
 * `options.maxSize`, or greater than `options.maxSize`.
 *
 * @internal
 */
function assertSize<TSize extends Size>(
  value: TSize,
  options: ResizableOptions<TSize>,
): TSize {
  const { comparator, isValid, maxSize } = options;

  if (isValid(value) && (maxSize === undefined || comparator(maxSize, value))) {
    return value;
  }

  return isValid(value) && maxSize !== undefined
    ? never(
        comparator(value, maxSize)
          ? "Size exceeds maximum size"
          : "Sizes are incomparable",
        RangeError,
      )
    : never("Invalid size value", RangeError);
}

/**
 * The {@link AbstractResizable} abstract class implements {@link Sized} with
 * validated `protected` transitions via {@link AbstractResizable.resize}.
 *
 * @typeParam TSize - The non-optional size value type.
 *
 * @public
 */
export abstract class AbstractResizable<
  TSize extends Size,
> implements Sized<TSize> {
  /**
   * {@inheritDoc Sized.maxSize}
   */
  public readonly maxSize?: TSize;

  /**
   * The {@link AbstractResizable.options} read-only property holds the frozen
   * configuration passed at construction.
   */
  protected readonly options: ResizableOptions<TSize>;

  #size: TSize;

  /**
   * {@inheritDoc Sized.size}
   */
  public get size(): TSize {
    return this.#size;
  }

  /**
   * The {@link AbstractResizable} constructor validates `options.size` and
   * optional `options.maxSize` and stores a shallowly frozen copy of
   * `options`.
   *
   * @param options - Initial size, optional upper bound, validator, and
   * partial order relation.
   *
   * @throws `RangeError` If `options.size` or `options.maxSize` is invalid,
   * incomparable, or if `options.size` exceeds `options.maxSize`.
   */
  protected constructor(options: ResizableOptions<TSize>) {
    if (options.maxSize !== undefined && !options.isValid(options.maxSize)) {
      never("Invalid maximum size value", RangeError);
    }

    this.#size = assertSize(options.size, options);
    this.maxSize = options.maxSize;
    this.options = Object.freeze({ ...options });
  }

  /**
   * The {@link AbstractResizable.resize} method validates `nextSize`, updates
   * {@link AbstractResizable.size}, and returns `nextSize`.
   *
   * @param nextSize - The target size value.
   *
   * @returns The validated `nextSize` value.
   *
   * @throws `RangeError` If `nextSize` is invalid, incomparable with
   * {@link AbstractResizable.maxSize}, or exceeds it.
   */
  protected resize(nextSize: TSize): TSize {
    return (this.#size = assertSize(nextSize, this.options));
  }
}
