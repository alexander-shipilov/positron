import type { ParserErrorName } from "./parser-error-name";

/**
 * The {@link ParserError} interface represents a `SyntaxError` augmented with
 * a specific {@link ParserErrorName} and source location coordinates.
 *
 * @typeParam TName - The literal {@link ParserErrorName} of the error.
 *
 * @public
 */
export interface ParserError<
  TName extends ParserErrorName = ParserErrorName,
> extends SyntaxError {
  /**
   * The {@link ParserError.column} read-only property returns the one-based
   * column number where the error occurred.
   */
  readonly column: number;

  /**
   * The {@link ParserError.index} read-only property returns the zero-based
   * character offset where the error occurred.
   */
  readonly index: number;

  /**
   * The {@link ParserError.line} read-only property returns the one-based
   * line number where the error occurred.
   */
  readonly line: number;

  /**
   * The {@link ParserError.name} read-only property returns the specific
   * {@link ParserErrorName} identifying the syntax violation.
   */
  readonly name: TName;
}
