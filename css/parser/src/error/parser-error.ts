/**
 * The {@link ParserError} class represents a non-fatal CSS syntax error
 * recorded at a zero-based UTF-16 code unit offset in the input source.
 *
 * @public
 */
export class ParserError extends SyntaxError {
  /**
   * The {@link ParserError.at} read-only property returns the zero-based
   * UTF-16 code unit offset in the source string where the error occurred.
   */
  public readonly at: number;

  /**
   * The {@link ParserError} constructor initializes a new syntax error at
   * offset `at`.
   *
   * @param message - A formatter receiving `at` and returning the error
   * message string.
   *
   * @param at - The zero-based UTF-16 code unit offset in the input source.
   */
  public constructor(message: (at: number) => string, at: number) {
    super(message(at));

    this.at = at;
  }
}
