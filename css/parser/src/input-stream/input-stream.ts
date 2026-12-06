import type { StreamEntry } from "@positron/stream";
import type { CodePoint, TextStream } from "@positron/unicode";
import type { Nullable, Nullish, Optional } from "@positron/utils";
import { StreamIterator } from "@positron/stream";

import type { Character } from "../character/character";

import { getCharacter } from "./get-character";

/**
 * The {@link InputStream} class wraps a {@link @positron/unicode#TextStream}
 * of {@link @positron/unicode#CodePoint} values and maps each code point to a
 * {@link Character} instance.
 *
 * @public
 */
export class InputStream implements TextStream<Character> {
  readonly #creator: (code: CodePoint) => Character;

  readonly #stream: TextStream<CodePoint>;

  /**
   * {@inheritDoc @positron/stream#Stream.count}
   */
  public get count(): number {
    return this.#stream.count;
  }

  /**
   * {@inheritDoc @positron/unicode#TextStream.index}
   */
  public get index(): number {
    return this.#stream.index;
  }

  /**
   * {@inheritDoc @positron/unicode#TextStream.source}
   */
  public get source(): string {
    return this.#stream.source;
  }

  /**
   * The {@link InputStream} constructor creates a {@link Character} stream
   * facade over `stream`.
   *
   * @param stream - The underlying {@link @positron/unicode#TextStream} of
   * Unicode code points.
   *
   * @param creator - A factory function creating {@link Character} instances.
   */
  public constructor(
    stream: TextStream<CodePoint>,
    creator: (code: CodePoint) => Character = getCharacter,
  ) {
    this.#stream = stream;
    this.#creator = creator;
  }

  /**
   * {@inheritDoc @positron/stream#Stream.consume}
   */
  public consume(): Nullish<Character> {
    const codePoint = this.#stream.consume();

    return codePoint === null ? null : this.#creator(codePoint);
  }

  /**
   * {@inheritDoc @positron/stream#Stream.lookahead}
   */
  public lookahead(count?: number): Nullish<Character>[] {
    return this.#stream
      .lookahead(count)
      .map((codePoint) =>
        codePoint === null ? null : this.#creator(codePoint),
      );
  }

  /**
   * {@inheritDoc @positron/stream#Stream.peek}
   */
  public peek(nth?: number): Nullable<Character> {
    const codePoint = this.#stream.peek(nth);

    return codePoint == null ? codePoint : this.#creator(codePoint);
  }

  /**
   * {@inheritDoc @positron/stream#Stream.reconsume}
   */
  public reconsume(): Optional<Character> {
    const codePoint = this.#stream.reconsume();

    return codePoint === undefined ? undefined : this.#creator(codePoint);
  }

  /**
   * {@inheritDoc @positron/stream#Stream.[Symbol.iterator]}
   */
  public [Symbol.iterator](): Iterator<StreamEntry<Character>, null> {
    return new StreamIterator(this);
  }
}
