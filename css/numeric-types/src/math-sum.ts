import type { MathValue } from "./math-value";
import type { NumericArray } from "./numeric-array";

/**
 * The {@link MathSum} interface represents the sum of two or more
 * {@link NumericValue} values - in cases where the result can't be
 * represented as a single value.
 *
 * @remarks
 * A {@link MathSum} is produced whenever an addition or subtraction can't
 * be resolved to a single value - for example, when the operands use
 * different units, such as a `<length>` and a `<percentage>`.
 *
 * Calling {@link NumericValue.add} or {@link NumericValue.sub} on
 * operands that can't be combined returns a {@link MathSum}; if every
 * operand shares the same unit, they resolve immediately to a single
 * {@link UnitValue} instead. {@link NumericValue.toSum}, by contrast,
 * always returns a {@link MathSum}, even when its terms could be combined
 * into a single value.
 *
 * The {@link MathSum} object represents the sum expression itself, not a
 * resolved value.
 *
 * @public
 */
export interface MathSum extends MathValue {
  /**
   * The {@link MathSum.values} read-only property returns a
   * {@link NumericArray} containing the {@link NumericValue} objects
   * being summed together.
   */
  readonly values: NumericArray;
}
