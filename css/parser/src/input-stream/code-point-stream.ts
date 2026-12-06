import type { CodePoint } from "@positron/unicode";
import type { Nullable, Nullish, Optional } from "@positron/utils";
import {
  CODE_POINT_LIMIT,
  codePointAt,
  getCodePointLength,
} from "@positron/unicode";

import { UnicodeCodePointStream } from "../@x/unicode";

import { isNullOrSurrogate } from "./is-null-or-surrogate";

const FF = 0x0c;
const CR = 0x0d;
const LF = 0x0a as CodePoint;
const REPLACEMENT = 0xfffd as CodePoint;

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
 * @internal
 */
export class CodePointStream extends UnicodeCodePointStream {
  #readIndex: number = 0;

  /**
   * {@inheritDoc @positron/stream#Stream.consume}
   */
  public override consume(): Nullish<CodePoint> {
    const codePoint = super.consume();

    return codePoint === CRLF ? LF : codePoint;
  }

  /**
   * {@inheritDoc @positron/stream#Stream.lookahead}
   */
  public override lookahead(count: number = 1): Nullish<CodePoint>[] {
    const codePoints = super.lookahead(count);

    for (let i = 0; i < codePoints.length; i++) {
      if (codePoints[i] === CRLF) {
        codePoints[i] = LF;
      }
    }

    return codePoints;
  }

  /**
   * {@inheritDoc @positron/stream#Stream.peek}
   */
  public override peek(nth: number = 0): Nullable<CodePoint> {
    const codePoint = super.peek(nth);

    return codePoint === CRLF ? LF : codePoint;
  }

  /**
   * {@inheritDoc @positron/stream#Stream.reconsume}
   */
  public override reconsume(): Optional<CodePoint> {
    const codePoint = super.reconsume();

    return codePoint === CRLF ? LF : codePoint;
  }

  /**
   * {@inheritDoc @positron/stream#AbstractStream.next}
   */
  protected override next(): Nullish<CodePoint> {
    let codePoint = codePointAt(this.source, this.#readIndex);

    if (codePoint === null) {
      return null;
    }

    // Replace any U+0000 NULL or surrogate code points in input with
    // `U+FFFD` REPLACEMENT CHARACTER.
    if (isNullOrSurrogate(codePoint)) {
      codePoint = REPLACEMENT;
    }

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
