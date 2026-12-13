import { GenericCharacter } from "@positron/unicode";

import { CharacterClassifier } from "./character-classifier";

const { MASKS } = CharacterClassifier;

/**
 * The {@link Character} class extends
 * {@link @positron/unicode#GenericCharacter} with lazily computed CSS Syntax
 * character classification flags.
 *
 * @public
 */
export class Character extends GenericCharacter {
  /**
   * The {@link Character.isDigit} read-only property returns `true` if this
   * character is an ASCII decimal digit (`0`–`9`).
   */
  public get isDigit(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.Digit);
  }

  /**
   * The {@link Character.isHexDigit} read-only property returns `true` if this
   * character is an ASCII hexadecimal digit (`0`–`9`, `A`–`F`, `a`–`f`).
   */
  public get isHexDigit(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.HexDigit);
  }

  /**
   * The {@link Character.isIdent} read-only property returns `true` if this
   * character is an identifier code point.
   */
  public get isIdent(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.Ident);
  }

  /**
   * The {@link Character.isIdentStart} read-only property returns `true` if
   * this character is an identifier start code point.
   */
  public get isIdentStart(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.IdentStart);
  }

  /**
   * The {@link Character.isLetter} read-only property returns `true` if this
   * character is an ASCII Latin letter (`A`–`Z` or `a`–`z`).
   */
  public get isLetter(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.Letter);
  }

  /**
   * The {@link Character.isLowercaseLetter} read-only property returns `true`
   * if this character is an ASCII lowercase Latin letter (`a`–`z`).
   */
  public get isLowercaseLetter(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.LowercaseLetter);
  }

  /**
   * The {@link Character.isNewline} read-only property returns `true` if this
   * character is `U+000A` LINE FEED.
   */
  public get isNewline(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.Newline);
  }

  /**
   * The {@link Character.isNonAsciiIdent} read-only property returns `true` if
   * this character is a non-ASCII identifier code point.
   */
  public get isNonAsciiIdent(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.NonAsciiIdent);
  }

  /**
   * The {@link Character.isNonPrintable} read-only property returns `true` if
   * this character is a non-printable control code point.
   */
  public get isNonPrintable(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.NonPrintable);
  }

  /**
   * The {@link Character.isNumericStart} read-only property returns `true` if
   * this character is a numeric start code point.
   */
  public get isNumericStart(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.NumericStart);
  }

  /**
   * The {@link Character.isUppercaseLetter} read-only property returns `true`
   * if this character is an ASCII uppercase Latin letter (`A`–`Z`).
   */
  public get isUppercaseLetter(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.UppercaseLetter);
  }

  /**
   * The {@link Character.isWhitespace} read-only property returns `true` if
   * this character is a whitespace code point (`U+0009`, `U+000A`, or
   * `U+0020`).
   */
  public get isWhitespace(): boolean {
    return CharacterClassifier.matches(this.value, MASKS.Whitespace);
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
