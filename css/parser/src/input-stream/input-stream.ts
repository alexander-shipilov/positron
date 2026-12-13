import type { Stream, StreamEntry } from "@positron/data-structures";
import type { Nullable, Nullish } from "@positron/utils";
import { StreamIterator } from "@positron/data-structures";

import type { Character } from "../character/character";
import type { CodePointStream } from "../code-point/code-point-stream";
import { getCharacter } from "../shared/get-character";

/**
 * @public
 */
export class InputStream implements Stream<Character> {
  readonly #stream: CodePointStream;

  /**
   * {@inheritDoc @positron/data-structures#Stream.count}
   */
  public get count(): number {
    return this.#stream.count;
  }

  /**
   *
   */
  public get index(): number {
    return this.#stream.index;
  }

  /**
   *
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
   */
  public constructor(stream: CodePointStream) {
    this.#stream = stream;
  }

  /**
   * {@inheritDoc @positron/data-structures#Stream.consume}
   */
  public consume(): Nullish<Character> {
    const codePoint = this.#stream.consume();

    return codePoint === null ? null : getCharacter(codePoint);
  }

  /**
   * {@inheritDoc @positron/data-structures#Stream.peek}
   */
  public lookahead(nth?: number): Nullable<Character> {
    const codePoint = this.#stream.lookahead(nth);

    return codePoint == null ? codePoint : getCharacter(codePoint);
  }

  /**
   * {@inheritDoc @positron/data-structures#Stream.[Symbol.iterator]}
   */
  public [Symbol.iterator](): Iterator<StreamEntry<Character>, null> {
    return new StreamIterator(this);
  }
}
