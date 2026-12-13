import type { Stream } from "@positron/data-structures";
import type { CodePoint } from "@positron/unicode";

/**
 * The {@link InputStream} interface represents a preprocessed stream of
 * Unicode {@link @positron/unicode#CodePoint} characters tracking line,
 * column, and zero-based character index positions.
 *
 * @public
 */
export interface InputStream extends Stream<CodePoint> {
  /**
   * The {@link InputStream.column} read-only property returns the current
   * one-based column number.
   */
  readonly column: number;

  /**
   * The {@link InputStream.index} read-only property returns the current
   * zero-based code point offset.
   */
  readonly index: number;

  /**
   * The {@link InputStream.line} read-only property returns the current
   * one-based line number.
   */
  readonly line: number;
}
