import type { CodePoint } from "@positron/unicode-code-point";
import { getCodePointLength } from "@positron/unicode-code-point";

import type { Character } from "./character";

/**
 * The {@link AbstractCharacter} class provides a base implementation of the
 * {@link Character} interface for Unicode scalar values.
 *
 * @public
 */
export abstract class AbstractCharacter implements Character {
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
   * The {@link AbstractCharacter} constructor initializes a new
   * {@link AbstractCharacter} instance for the given Unicode
   * {@link @positron/unicode-code-point#CodePoint}.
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
