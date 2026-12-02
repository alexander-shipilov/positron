import type { ImplNumeric } from "../@x/css-numeric-impl-types";

/**
 * The {@link NumericPartClass} type represents a constructor for a
 * {@link NumericPart} segment accepting `impl` and optional trailing arguments.
 *
 * @typeParam TPart - The segment interface implemented by the class.
 *
 * @typeParam TImpl - The minimal facade slice required by the segment.
 *
 * @typeParam TRest - Optional additional constructor parameter types.
 *
 * @public
 */
export abstract class NumericPart<TImpl extends Partial<ImplNumeric>> {
  /**
   * The {@link NumericPart.impl} read-only property holds the underlying
   * implementation instance.
   */
  protected readonly impl: TImpl;

  /**
   * The {@link NumericPart} constructor initializes the segment with the
   * provided implementation instance.
   *
   * @param impl - The implementation instance to bind.
   */
  public constructor(impl: TImpl) {
    this.impl = impl;
  }
}
