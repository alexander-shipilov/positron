/**
 * The {@link ParserErrorName} type represents the union of `PascalCase`
 * error names defined by CSS Syntax Module Level 3 tokenization and parsing.
 *
 * @public
 */
export type ParserErrorName =
  | "BadStringError"
  | "BadUrlError"
  | "EofInCommentError"
  | "EofInStringError"
  | "EofInUrlError"
  | "InvalidDeclarationError"
  | "InvalidRuleError"
  | "UnexpectedEofError"
  | "UnexpectedTokenError";
