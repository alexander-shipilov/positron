import type { Nullish } from "@positron/utils";
import { AbstractStream } from "@positron/stream";

import type { CodePoint } from "./code-point";
import { codePointAt } from "./code-point-at";
import { getCodePointLength } from "./get-code-point-length";

/**
 * The {@link CodePointStream} class reads Unicode {@link CodePoint} values
 * sequentially from a UTF-16 string, advancing by `1` or `2` code units per
 * scalar code point.
 *
 * @public
 */
export class CodePointStream extends AbstractStream<CodePoint> {
  #pos: number = 0;

  readonly #source: string;

  /**
   * The {@link CodePointStream} constructor initializes a new stream over
   * `source`.
   *
   * @param source - The input string to iterate by Unicode code points.
   */
  public constructor(source: string) {
    super();

    this.#source = source;
  }

  /**
   * {@inheritDoc @positron/stream#AbstractStream.next}
   */
  protected override next(): Nullish<CodePoint> {
    const codePoint = codePointAt(this.#source, this.#pos);

    if (codePoint !== null) {
      this.#pos += getCodePointLength(codePoint);
    }

    return codePoint;
  }
}
