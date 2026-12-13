import type { Size } from "../sized/size";

import type { ResizableOptions } from "./resizable-options";
import { AbstractResizable } from "./abstract-resizable";

/**
 * The {@link GenericResizable} class exposes validated size transitions via a
 * `public` {@link GenericResizable.resize} method for composition.
 *
 * @typeParam TSize - The non-optional size value type.
 *
 * @public
 */
export class GenericResizable<
  TSize extends Size,
> extends AbstractResizable<TSize> {
  /**
   * The {@link GenericResizable} constructor validates `options.size` and
   * optional `options.maxSize`.
   *
   * @param options - Initial size, optional upper bound, validator, and
   * partial order relation.
   *
   * @throws `RangeError` If `options.size` or `options.maxSize` is invalid,
   * incomparable, or if `options.size` exceeds `options.maxSize`.
   */
  public constructor(options: ResizableOptions<TSize>) {
    super(options);
  }

  /**
   * The {@link GenericResizable.resize} method overrides
   * {@link AbstractResizable.resize} with `public` visibility to validate and
   * apply transitions to `nextSize`.
   *
   * @param nextSize - The target size value.
   *
   * @returns The validated `nextSize` value.
   *
   * @throws `RangeError` If `nextSize` is invalid, incomparable with
   * {@link AbstractResizable.maxSize}, or exceeds it.
   */
  public override resize(nextSize: TSize): TSize {
    return super.resize(nextSize);
  }
}
