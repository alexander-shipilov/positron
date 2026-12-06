import type { Nullish, Optional } from "@positron/utils";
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
  /**
   * {@inheritDoc TextStream.source}
   */
  public readonly source: string;

  #index: number = 0;

  #readIndex: number = 0;

  /**
   * {@inheritDoc TextStream.index}
   */
  public get index(): number {
    return this.#index;
  }

  /**
   * The {@link CodePointStream} constructor initializes a new stream over
   * `source`.
   *
   * @param source - The input string to iterate by Unicode code points.
   */
  public constructor(source: string) {
    super();

    this.source = source;
  }

  /**
   * {@inheritDoc @positron/stream#Stream.consume}
   */
  public override consume(): Nullish<CodePoint> {
    const codePoint = super.consume();

    if (codePoint !== null) {
      this.#index += getCodePointLength(codePoint);
    }

    return codePoint;
  }

  /**
   * {@inheritDoc @positron/stream#Stream.reconsume}
   */
  public override reconsume(): Optional<CodePoint> {
    const codePoint = super.reconsume();

    if (codePoint !== undefined) {
      this.#index -= getCodePointLength(codePoint);
    }

    return codePoint;
  }

  /**
   * {@inheritDoc @positron/stream#AbstractStream.next}
   */
  protected override next(): Nullish<CodePoint> {
    const codePoint = codePointAt(this.source, this.#readIndex);

    if (codePoint !== null) {
      this.#readIndex += getCodePointLength(codePoint);
    }

    return codePoint;
  }
}
