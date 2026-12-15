import type { CodePoint } from "@positron/unicode";

/**
 * The {@link CodePointCharacter} interface represents a single Unicode
 * character backed by a validated {@link @positron/unicode#CodePoint}.
 *
 * @public
 */
export interface CodePointCharacter {
  /**
   * The {@link CodePointCharacter.length} read-only property returns the
   * UTF-16 code unit length (`1` or `2`) of this character.
   */
  readonly length: number;

  /**
   * The {@link CodePointCharacter.value} read-only property holds the numeric
   * Unicode {@link @positron/unicode#CodePoint} value.
   */
  readonly value: CodePoint;

  /**
   * The {@link CodePointCharacter.toString} method returns the string
   * representation of this character.
   *
   * @returns A string containing the Unicode character for
   * {@link CodePointCharacter.value}.
   */
  toString(): string;
}
