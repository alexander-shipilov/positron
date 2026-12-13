import { codePointAt, getCodePointLength } from "@positron/unicode";

import { GenericInputStream } from "./generic-input-stream";

/**
 * The {@link StringInputStream} class extends {@link GenericInputStream} to
 * iterate and preprocess Unicode code points directly from a JavaScript
 * string.
 *
 * @public
 */
export class StringInputStream extends GenericInputStream {
  /**
   * The {@link StringInputStream} constructor initializes a new preprocessed
   * input stream over the given `source` string.
   *
   * @param source - The source string to decode into Unicode code points.
   */
  public constructor(source: string) {
    let readIndex = 0;

    super(() => {
      const codePoint = codePointAt(source, readIndex) ?? null;

      if (codePoint !== null) {
        readIndex += getCodePointLength(codePoint);
      }

      return codePoint;
    });
  }
}
