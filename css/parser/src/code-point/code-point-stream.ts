import type { CodePoint } from "@positron/unicode";
import type { Nullable, Nullish } from "@positron/utils";
import { AbstractStream } from "@positron/data-structures";
import {
  CODE_POINT_LIMIT,
  codePointAt,
  getCodePointLength,
} from "@positron/unicode";

import { toValidCodePoint } from "../shared/to-valid-code-point";

const FF = 0x0c;
const CR = 0x0d;
const LF = 0x0a as CodePoint;

// Synthetic sentinel code point above `CODE_POINT_LIMIT` representing a
// collapsed `\r\n` pair: `getCodePointLength(CRLF)` evaluates to `2`,
// keeping `#readIndex` and `super.index` aligned with UTF-16 source offsets
// across lookahead and backtracking before being normalized to `LF` on read.
const CRLF = (CODE_POINT_LIMIT + 1) as CodePoint;

/**
 * The {@link CodePointStream} class extends
 * {@link @positron/unicode#CodePointStream} to preprocess Unicode code points
 * according to CSS Syntax Module Level 3 input stream rules.
 *
 * @public
 */
export class CodePointStream extends AbstractStream<CodePoint> {
  /**
   * The {@link CodePointStream.source} property contains the source string.
   */
  public readonly source: string;

  #index: number = 0;

  #readIndex: number = 0;

  public get index(): number {
    return this.#index;
  }

  public constructor(source: string) {
    super();
    this.source = source;
  }

  /**
   * {@inheritDoc @positron/data-structures#StreamLike.consume}
   */
  public override consume(): Nullish<CodePoint> {
    const codePoint = super.consume();

    if (codePoint !== null) {
      this.#index += getCodePointLength(codePoint);
    }

    return codePoint === CRLF ? LF : codePoint;
  }

  /**
   * {@inheritDoc @positron/data-structures#Stream.lookahead}
   */
  public override lookahead(nth: number = 0): Nullable<CodePoint> {
    const codePoint = super.lookahead(nth);

    return codePoint === CRLF ? LF : codePoint;
  }

  /**
   * {@inheritDoc @positron/data-structures#AbstractStream.next}
   */
  protected override next(): Nullish<CodePoint> {
    let codePoint = codePointAt(this.source, this.#readIndex);

    if (codePoint === undefined) {
      return null;
    }

    // Replace any U+0000 NULL or surrogate code points in input with
    // `U+FFFD` REPLACEMENT CHARACTER.
    codePoint = toValidCodePoint(codePoint);

    // Replace any U+000D CARRIAGE RETURN (CR) code points, U+000C FORM FEED
    // (FF) code points, or pairs of U+000D CARRIAGE RETURN (CR) followed by
    // U+000A LINE FEED (LF) in input by a single U+000A LINE FEED (LF) code
    // point.
    if (
      codePoint === CR &&
      codePointAt(this.source, this.#readIndex + 1) === LF
    ) {
      codePoint = CRLF;
    }

    if (codePoint === CR || codePoint === FF) {
      codePoint = LF;
    }

    this.#readIndex += getCodePointLength(codePoint);

    return codePoint;
  }
}
