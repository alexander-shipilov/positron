import type { CssParserErrorName } from "./@x/syntax-spec";

export type Error = {
  [K in CssParserErrorName as K extends `${infer Name}Error` ? Name : never]: K;
};

export const ERROR: Readonly<Error> = Object.freeze({
  BadString: "BadStringError",
  BadUrl: "BadUrlError",
  EofInComment: "EofInCommentError",
  EofInString: "EofInStringError",
  EofInUrl: "EofInUrlError",
  InvalidDeclaration: "InvalidDeclarationError",
  InvalidRule: "InvalidRuleError",
  UnexpectedEof: "UnexpectedEofError",
  UnexpectedToken: "UnexpectedTokenError",
});
