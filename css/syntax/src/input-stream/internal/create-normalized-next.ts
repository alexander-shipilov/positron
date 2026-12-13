import type { StreamNext } from "@positron/data-structures";
import type { CodePoint } from "@positron/unicode";
import type { Nullable, Nullish } from "@positron/utils";
import {
  CARRIAGE_RETURN,
  FORM_FEED,
  LINE_FEED,
  NULL,
  REPLACEMENT_CHARACTER,
  SURROGATE_END,
  SURROGATE_START,
} from "@positron/unicode";

import type { Crlf } from "./crlf";
import { CRLF } from "./crlf";

/**
 * The {@link createNormalizedNext} function wraps a raw {@link StreamNext}
 * code-point reader with CSS Syntax Module Level 3 input stream preprocessing,
 * folding `CRLF` pairs into {@link CRLF}, normalizing `CR` and `FF` to `LF`,
 * and replacing `NULL` and surrogate code points with `U+FFFD`.
 *
 * @param getNext - The raw {@link CodePoint} reader function.
 *
 * @returns A preprocessed {@link StreamNext} reader yielding normalized
 * {@link CodePoint} values or {@link CRLF}.
 *
 * @internal
 */
export function createNormalizedNext(
  getNext: StreamNext<CodePoint>,
): StreamNext<CodePoint | Crlf> {
  let nextCodePoint: Nullable<CodePoint> = undefined;

  /**
   * Normalizes `codePoint` according to CSS Syntax Module Level 3 input stream
   * preprocessing rules (`NULL` and surrogates to `U+FFFD`; `CR`, `FF`, and
   * `CRLF` to `LF`).
   */
  function normalize(codePoint: CodePoint): CodePoint | Crlf {
    // Replace any U+000D CARRIAGE RETURN (CR) code points, U+000C FORM FEED
    // (FF) code points, or pairs of U+000D CARRIAGE RETURN (CR) followed by
    // U+000A LINE FEED (LF) in input by a single U+000A LINE FEED (LF) code
    // point.
    if (codePoint === CARRIAGE_RETURN) {
      const next = getNext();

      if (next !== LINE_FEED) {
        nextCodePoint = next;

        return LINE_FEED;
      }

      return CRLF;
    }

    if (codePoint === FORM_FEED) {
      return LINE_FEED;
    }

    // Replace any U+0000 NULL or surrogate code points in input with
    // `U+FFFD` REPLACEMENT CHARACTER.
    if (codePoint === NULL) {
      return REPLACEMENT_CHARACTER;
    }

    if (codePoint >= SURROGATE_START && codePoint <= SURROGATE_END) {
      return REPLACEMENT_CHARACTER;
    }

    return codePoint;
  }

  /**
   * Reads the next raw code point (using the single-character lookahead slot
   * when populated) and applies CSS input stream preprocessing.
   */
  return (): Nullish<CodePoint | Crlf> => {
    let codePoint;

    if (nextCodePoint === undefined) {
      codePoint = getNext();
    } else {
      codePoint = nextCodePoint;
      nextCodePoint = undefined;
    }

    if (codePoint === null) {
      return null;
    }

    return codePoint > CARRIAGE_RETURN && codePoint < SURROGATE_START
      ? codePoint
      : normalize(codePoint);
  };
}
