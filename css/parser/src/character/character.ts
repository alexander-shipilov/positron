import type { Optional } from "@positron/utils";
import { GenericCharacter } from "@positron/unicode";

import { Classifier } from "./classifier";

const { MASKS } = Classifier;

/**
 * The {@link Character} class extends
 * {@link @positron/unicode#GenericCharacter} with lazily computed CSS Syntax
 * character classification flags.
 *
 * @public
 */
export class Character extends GenericCharacter {
  #mask: Optional<number> = undefined;

  /**
   * The {@link Character.isDigit} read-only property returns `true` if this
   * character is an ASCII decimal digit (`0`–`9`).
   */
  public get isDigit(): boolean {
    return (this.mask & MASKS.Digit) !== 0;
  }

  /**
   * The {@link Character.isHexDigit} read-only property returns `true` if this
   * character is an ASCII hexadecimal digit (`0`–`9`, `A`–`F`, `a`–`f`).
   */
  public get isHexDigit(): boolean {
    return (this.mask & MASKS.HexDigit) !== 0;
  }

  /**
   * The {@link Character.isIdent} read-only property returns `true` if this
   * character is an identifier code point.
   */
  public get isIdent(): boolean {
    return (this.mask & MASKS.Ident) !== 0;
  }

  /**
   * The {@link Character.isIdentStart} read-only property returns `true` if
   * this character is an identifier start code point.
   */
  public get isIdentStart(): boolean {
    return (this.mask & MASKS.IdentStart) !== 0;
  }

  /**
   * The {@link Character.isLetter} read-only property returns `true` if this
   * character is an ASCII Latin letter (`A`–`Z` or `a`–`z`).
   */
  public get isLetter(): boolean {
    return (this.mask & MASKS.Letter) !== 0;
  }

  /**
   * The {@link Character.isLowercaseLetter} read-only property returns `true`
   * if this character is an ASCII lowercase Latin letter (`a`–`z`).
   */
  public get isLowercaseLetter(): boolean {
    return (this.mask & MASKS.LowercaseLetter) !== 0;
  }

  /**
   * The {@link Character.isNewline} read-only property returns `true` if this
   * character is `U+000A` LINE FEED.
   */
  public get isNewline(): boolean {
    return (this.mask & MASKS.Newline) !== 0;
  }

  /**
   * The {@link Character.isNonAsciiIdent} read-only property returns `true` if
   * this character is a non-ASCII identifier code point.
   */
  public get isNonAsciiIdent(): boolean {
    return (this.mask & MASKS.NonAsciiIdent) !== 0;
  }

  /**
   * The {@link Character.isNonPrintable} read-only property returns `true` if
   * this character is a non-printable control code point.
   */
  public get isNonPrintable(): boolean {
    return (this.mask & MASKS.NonPrintable) !== 0;
  }

  /**
   * The {@link Character.isNumericStart} read-only property returns `true` if
   * this character is a numeric start code point.
   */
  public get isNumericStart(): boolean {
    return (this.mask & MASKS.NumericStart) !== 0;
  }

  /**
   * The {@link Character.isUppercaseLetter} read-only property returns `true`
   * if this character is an ASCII uppercase Latin letter (`A`–`Z`).
   */
  public get isUppercaseLetter(): boolean {
    return (this.mask & MASKS.UppercaseLetter) !== 0;
  }

  /**
   * The {@link Character.isWhitespace} read-only property returns `true` if
   * this character is a whitespace code point (`U+0009`, `U+000A`, or
   * `U+0020`).
   */
  public get isWhitespace(): boolean {
    return (this.mask & MASKS.Whitespace) !== 0;
  }

  /**
   * The {@link Character.mask} read-only property returns the cached bitmask.
   */
  public get mask(): number {
    return (this.#mask ??= Classifier.getMask(this.value));
  }

  /**
   * The {@link Character.isEqual} method checks whether this character has
   * the same Unicode code point as `char`.
   *
   * @param char - The character to compare against.
   *
   * @returns `true` if both characters represent the same code point.
   */
  public isEqual(char: Character): boolean {
    return this === char || this.value === char.value;
  }
}
