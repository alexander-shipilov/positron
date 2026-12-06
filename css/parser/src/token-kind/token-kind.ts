/**
 * The {@link AtKeywordTokenKind} type represents the `"at-keyword"` token
 * discriminant literal.
 *
 * @public
 */
export type AtKeywordTokenKind = "at-keyword";

/**
 * The {@link BadStringTokenKind} type represents the `"bad-string"` token
 * discriminant literal.
 *
 * @public
 */
export type BadStringTokenKind = "bad-string";

/**
 * The {@link BadUrlTokenKind} type represents the `"bad-url"` token
 * discriminant literal.
 *
 * @public
 */
export type BadUrlTokenKind = "bad-url";

/**
 * The {@link CdcTokenKind} type represents the `"CDC"` token discriminant
 * literal.
 *
 * @public
 */
export type CdcTokenKind = "CDC";

/**
 * The {@link CdoTokenKind} type represents the `"CDO"` token discriminant
 * literal.
 *
 * @public
 */
export type CdoTokenKind = "CDO";

/**
 * The {@link ColonTokenKind} type represents the `"colon"` token discriminant
 * literal.
 *
 * @public
 */
export type ColonTokenKind = "colon";

/**
 * The {@link CommaTokenKind} type represents the `"comma"` token discriminant
 * literal.
 *
 * @public
 */
export type CommaTokenKind = "comma";

/**
 * The {@link DelimTokenKind} type represents the `"delim"` token discriminant
 * literal.
 *
 * @public
 */
export type DelimTokenKind = "delim";

/**
 * The {@link DimensionTokenKind} type represents the `"dimension"` token
 * discriminant literal.
 *
 * @public
 */
export type DimensionTokenKind = "dimension";

/**
 * The {@link FunctionTokenKind} type represents the `"function"` token
 * discriminant literal.
 *
 * @public
 */
export type FunctionTokenKind = "function";

/**
 * The {@link HashTokenKind} type represents the `"hash"` token discriminant
 * literal.
 *
 * @public
 */
export type HashTokenKind = "hash";

/**
 * The {@link IdentTokenKind} type represents the `"ident"` token discriminant
 * literal.
 *
 * @public
 */
export type IdentTokenKind = "ident";

/**
 * The {@link LeftCurlyBracketTokenKind} type represents the `"{"` token
 * discriminant literal.
 *
 * @public
 */
export type LeftCurlyBracketTokenKind = "{";

/**
 * The {@link LeftParenTokenKind} type represents the `"("` token discriminant
 * literal.
 *
 * @public
 */
export type LeftParenTokenKind = "(";

/**
 * The {@link LeftSquareBracketTokenKind} type represents the `"["` token
 * discriminant literal.
 *
 * @public
 */
export type LeftSquareBracketTokenKind = "[";

/**
 * The {@link NumberTokenKind} type represents the `"number"` token
 * discriminant literal.
 *
 * @public
 */
export type NumberTokenKind = "number";

/**
 * The {@link PercentageTokenKind} type represents the `"percentage"` token
 * discriminant literal.
 *
 * @public
 */
export type PercentageTokenKind = "percentage";

/**
 * The {@link RightCurlyBracketTokenKind} type represents the `"}"` token
 * discriminant literal.
 *
 * @public
 */
export type RightCurlyBracketTokenKind = "}";

/**
 * The {@link RightParenTokenKind} type represents the `")"` token
 * discriminant literal.
 *
 * @public
 */
export type RightParenTokenKind = ")";

/**
 * The {@link RightSquareBracketTokenKind} type represents the `"]"` token
 * discriminant literal.
 *
 * @public
 */
export type RightSquareBracketTokenKind = "]";

/**
 * The {@link SemicolonTokenKind} type represents the `"semicolon"` token
 * discriminant literal.
 *
 * @public
 */
export type SemicolonTokenKind = "semicolon";

/**
 * The {@link StringTokenKind} type represents the `"string"` token
 * discriminant literal.
 *
 * @public
 */
export type StringTokenKind = "string";

/**
 * The {@link TokenKind} type represents the union of discriminant string
 * literals for all CSS Syntax Module Level 3 tokens.
 *
 * @public
 */
export type TokenKind =
  | AtKeywordTokenKind
  | BadStringTokenKind
  | BadUrlTokenKind
  | CdcTokenKind
  | CdoTokenKind
  | ColonTokenKind
  | CommaTokenKind
  | DelimTokenKind
  | DimensionTokenKind
  | FunctionTokenKind
  | HashTokenKind
  | IdentTokenKind
  | LeftCurlyBracketTokenKind
  | LeftParenTokenKind
  | LeftSquareBracketTokenKind
  | NumberTokenKind
  | PercentageTokenKind
  | RightCurlyBracketTokenKind
  | RightParenTokenKind
  | RightSquareBracketTokenKind
  | SemicolonTokenKind
  | StringTokenKind
  | UnicodeRangeTokenKind
  | UrlTokenKind
  | WhitespaceTokenKind;

/**
 * The {@link UnicodeRangeTokenKind} type represents the `"unicode-range"`
 * token discriminant literal.
 *
 * @public
 */
export type UnicodeRangeTokenKind = "unicode-range";

/**
 * The {@link UrlTokenKind} type represents the `"url"` token discriminant
 * literal.
 *
 * @public
 */
export type UrlTokenKind = "url";

/**
 * The {@link WhitespaceTokenKind} type represents the `"whitespace"` token
 * discriminant literal.
 *
 * @public
 */
export type WhitespaceTokenKind = "whitespace";

/**
 * The {@link TOKEN_KIND} constant defines frozen discriminant string literals
 * for all CSS Syntax Module Level 3 tokens.
 *
 * @public
 */
export const TOKEN_KIND = Object.freeze({
  AtKeyword: "at-keyword",
  BadString: "bad-string",
  BadUrl: "bad-url",
  CDC: "CDC",
  CDO: "CDO",
  Colon: "colon",
  Comma: "comma",
  Delim: "delim",
  Dimension: "dimension",
  Function: "function",
  Hash: "hash",
  Ident: "ident",
  LeftCurlyBracket: "{",
  LeftParen: "(",
  LeftSquareBracket: "[",
  Number: "number",
  Percentage: "percentage",
  RightCurlyBracket: "}",
  RightParen: ")",
  RightSquareBracket: "]",
  Semicolon: "semicolon",
  String: "string",
  UnicodeRange: "unicode-range",
  Url: "url",
  Whitespace: "whitespace",
} as const satisfies Record<string, TokenKind>);
