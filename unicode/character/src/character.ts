import type { CodePoint } from "@positron/unicode-code-point";

/**
 * The {@link Character} interface represents a single Unicode character
 * backed by a validated {@link @positron/unicode-code-point#CodePoint}.
 *
 * @public
 */
export interface Character {
  /**
   * The {@link Character.length} read-only property returns the UTF-16 code
   * unit length (`1` or `2`) of this character.
   */
  readonly length: number;

  /**
   * The {@link Character.value} read-only property holds the numeric Unicode
   * {@link @positron/unicode-code-point#CodePoint} value.
   */
  readonly value: CodePoint;

  /**
   * The {@link Character.toString} method returns the string representation
   * of this character.
   *
   * @returns A string containing the Unicode character for
   * {@link Character.value}.
   */
  toString(): string;
}
