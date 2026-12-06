import type { Nullish } from "@positron/utils";
import { AbstractStream } from "@positron/stream";

import type { CodePoint } from "./code-point/code-point";
import type { TextStream } from "./text-stream";
import { codePointAt } from "./code-point/code-point-at";
import { getCodePointLength } from "./code-point/get-code-point-length";

/**
 * The {@link CodePointStream} class reads Unicode {@link CodePoint} values
 * sequentially from a UTF-16 string, advancing by `1` or `2` code units per
 * scalar code point.
 *
 * @public
 */
export class CodePointStream
  extends AbstractStream<CodePoint>
  implements TextStream<CodePoint>
{
  #index: number = 0;

  readonly #source: string;

  /**
   * {@inheritDoc TextStream.index}
   */
  public get index(): number {
    return this.#index;
  }

  /**
   * {@inheritDoc TextStream.source}
   */
  public get source(): string {
    return this.#source;
  }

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
    const codePoint = codePointAt(this.#source, this.#index);

    if (codePoint !== null) {
      this.#index += getCodePointLength(codePoint);
    }

    return codePoint;
  }
}
