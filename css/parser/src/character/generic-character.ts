import type { CodePoint } from "@positron/unicode";
import { getCodePointLength } from "@positron/unicode";

import type { CodePointCharacter } from "./code-point-character";

/**
 * The {@link GenericCharacter} class provides a base implementation of the
 * {@link CodePointCharacter} interface for Unicode scalar values.
 *
 * @public
 */
export class GenericCharacter implements CodePointCharacter {
  /**
   * {@inheritDoc CodePointCharacter.value}
   */
  public readonly value: CodePoint;

  /**
   * {@inheritDoc CodePointCharacter.length}
   */
  public get length(): number {
    return getCodePointLength(this.value);
  }

  /**
   * The {@link GenericCharacter} constructor initializes a new
   * {@link GenericCharacter} instance for the given Unicode
   * {@link @positron/unicode#CodePoint}.
   *
   * @param value - The Unicode code point value.
   */
  public constructor(value: CodePoint) {
    this.value = value;
  }

  /**
   * {@inheritDoc CodePointCharacter.toString}
   */
  public toString(): string {
    return String.fromCodePoint(this.value);
  }
}
