import type { Code } from "./code";

/**
 * The {@link CodePoint} interface represents a Unicode code point value with
 * UTF-16 length and string conversion capabilities.
 *
 * @public
 */
export interface CodePoint {
  /**
   * The {@link CodePoint.length} read-only property returns the UTF-16 code
   * unit length (`1` or `2`) of this code point.
   */
  readonly length: number;

  /**
   * The {@link CodePoint.value} read-only property holds the numeric Unicode
   * code point value.
   */
  readonly value: Code;

  /**
   * The {@link CodePoint.toString} method returns the single-character string
   * representation of this code point.
   *
   * @returns A string containing the Unicode character for this code point.
   */
  toString(): string;
}
