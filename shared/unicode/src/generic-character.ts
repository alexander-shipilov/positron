import type { Character } from "./character";
import type { CodePoint } from "./code-point/code-point";
import { getCodePointLength } from "./code-point/get-code-point-length";

/**
 * The {@link GenericCharacter} class provides a base implementation of the
 * {@link Character} interface for Unicode scalar values.
 *
 * @public
 */
export class GenericCharacter implements Character {
  /**
   * {@inheritDoc Character.value}
   */
  public readonly value: CodePoint;

  /**
   * {@inheritDoc Character.length}
   */
  public get length(): number {
    return getCodePointLength(this.value);
  }

  /**
   * The {@link GenericCharacter} constructor initializes a new
   * {@link GenericCharacter} instance for the given Unicode {@link CodePoint}.
   *
   * @param value - The Unicode code point value.
   */
  public constructor(value: CodePoint) {
    this.value = value;
  }

  /**
   * {@inheritDoc Character.toString}
   */
  public toString(): string {
    return String.fromCodePoint(this.value);
  }
}
