import type { Code } from "./code";
import type { CodePoint } from "./code-point";
import { BMP_POINT_LIMIT } from "./internal/bmp-point-limit";

/**
 * The {@link AbstractCodePoint} class provides a base implementation of the
 * {@link CodePoint} interface for Unicode scalar values.
 *
 * @public
 */
export abstract class AbstractCodePoint implements CodePoint {
  /**
   * {@inheritDoc CodePoint.value}
   */
  public readonly value: Code;

  /**
   * {@inheritDoc CodePoint.length}
   */
  public get length(): number {
    return this.value >= BMP_POINT_LIMIT ? 2 : 1;
  }

  /**
   * The {@link AbstractCodePoint} constructor initializes a new
   * {@link AbstractCodePoint} instance for the given Unicode code point
   * `value`.
   *
   * @param value - The Unicode code point value.
   */
  public constructor(value: Code) {
    this.value = value;
  }

  /**
   * {@inheritDoc CodePoint.toString}
   */
  public toString(): string {
    return String.fromCodePoint(this.value);
  }
}
