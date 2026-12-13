import type { InputStream } from "@positron/css-syntax-spec";
import type { StreamEntry, StreamNext } from "@positron/data-structures";
import type { CodePoint } from "@positron/unicode";
import type { Nullable, Nullish } from "@positron/utils";
import { GenericStream, StreamIterator } from "@positron/data-structures";
import { LINE_FEED } from "@positron/unicode";

import type { Crlf } from "./internal/crlf";
import { createNormalizedNext } from "./internal/create-normalized-next";
import { CRLF } from "./internal/crlf";

/**
 * The {@link GenericInputStream} class implements
 * {@link @positron/css-syntax-spec#InputStream} over a
 * {@link @positron/data-structures#StreamNext} code-point reader, normalizing
 * newlines and replacing `U+0000` NULL and surrogate code points with
 * `U+FFFD` while tracking source line, column, and index positions.
 *
 * @public
 */
export class GenericInputStream
  extends GenericStream<CodePoint | Crlf>
  implements InputStream
{
  #column: number = 1;

  #index: number = 0;

  #line: number = 1;

  /**
   * {@inheritDoc @positron/css-syntax-spec#InputStream.column}
   */
  public get column(): number {
    return this.#column;
  }

  /**
   * {@inheritDoc @positron/css-syntax-spec#InputStream.index}
   */
  public get index(): number {
    return this.#index;
  }

  /**
   * {@inheritDoc @positron/css-syntax-spec#InputStream.line}
   */
  public get line(): number {
    return this.#line;
  }

  /**
   * The {@link GenericInputStream} constructor initializes a new preprocessed
   * input stream backed by the given `next` code-point reader function.
   *
   * @param next - The function to read the next raw
   * {@link @positron/unicode#CodePoint} from the source, or `null` at EOF.
   */
  public constructor(next: StreamNext<CodePoint>) {
    super(createNormalizedNext(next));
  }

  /**
   * {@inheritDoc @positron/data-structures#StreamLike.consume}
   */
  public override consume(): Nullish<CodePoint> {
    let codePoint = super.consume();

    if (codePoint === null) {
      return codePoint;
    }

    if (codePoint === CRLF) {
      codePoint = LINE_FEED;
      this.#index += 1;
    }

    if (codePoint === LINE_FEED) {
      this.#line += 1;
      this.#column = 0;
    }

    this.#column += 1;
    this.#index += 1;

    return codePoint;
  }

  /**
   * {@inheritDoc @positron/data-structures#Stream.lookahead}
   */
  public override lookahead(nth: number = 0): Nullable<CodePoint> {
    const codePoint = super.lookahead(nth);

    return codePoint === CRLF ? LINE_FEED : codePoint;
  }

  /**
   * The `GenericInputStream[Symbol.iterator]` method returns a
   * {@link @positron/data-structures#StreamIterator} yielding
   * `[codePoint, index]` entries from this stream.
   *
   * @returns A {@link @positron/data-structures#StreamIterator} for this
   * stream.
   */
  public override [Symbol.iterator](): Iterator<StreamEntry<CodePoint>, null> {
    return new StreamIterator(this);
  }
}
