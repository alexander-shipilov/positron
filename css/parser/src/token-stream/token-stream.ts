import type { CodePoint } from "@positron/unicode";
import type { Nullish } from "@positron/utils";
import { AbstractStream } from "@positron/data-structures";
import { template, toNumber } from "@positron/utils";

import type { Character } from "../character/character";
import type { InputStream } from "../input-stream/input-stream";
import type { TokenFactory } from "../token-factory/token-factory";
import type { AtKeywordToken } from "../token/at-keyword-token";
import type { BadStringToken } from "../token/bad-string-token";
import type { BadUrlToken } from "../token/bad-url-token";
import type { CdcToken } from "../token/cdc-token";
import type { CdoToken } from "../token/cdo-token";
import type { DelimToken } from "../token/delim-token";
import type { DimensionToken } from "../token/dimension-token";
import type { FunctionToken } from "../token/function-token";
import type { HashToken } from "../token/hash-token";
import type { IdentToken } from "../token/ident-token";
import type { NumberToken } from "../token/number-token";
import type { NumericalSign } from "../token/numerical-sign";
import type { NumericalType } from "../token/numerical-type";
import type { PercentageToken } from "../token/percentage-token";
import type { StringToken } from "../token/string-token";
import type { Token } from "../token/token";
import type { UnicodeRangeToken } from "../token/unicode-range-token";
import type { UrlToken } from "../token/url-token";
import type { WhitespaceToken } from "../token/whitespace-token";
import { ParserError } from "../error/parser-error";
import { fromHexCodePoints } from "../shared/from-hex-code-points";
import { getCharCodePoint } from "../shared/get-char-code-point";
import { getCharacter } from "../shared/get-character";
import { isUrlSequence } from "../shared/is-url-sequence";
import { REPLACEMENT, toValidCodePoint } from "../shared/to-valid-code-point";
import { HASH_TYPE } from "../token/hash-type";
import { NUMERICAL_TYPE } from "../token/numerical-type";

import type { TokenStreamOpts } from "./token-stream-opts";

const EOF = getCharacter(0 as CodePoint);

const APOSTROPHE = getCharCodePoint("'");
const ASTERISK = getCharCodePoint("*");
const COMMA = getCharCodePoint(",");
const COMMERCIAL_AT = getCharCodePoint("@");
const DIGIT_ZERO = getCharCodePoint("0");
const EXCLAMATION = getCharCodePoint("!");
const GREATER_THAN = getCharCodePoint(">");
const HYPHEN_MINUS = getCharCodePoint("-");
const FULL_STOP = getCharCodePoint(".");
const LATIN_CAPITAL_E = getCharCodePoint("E");
const LATIN_CAPITAL_F = getCharCodePoint("F");
const LATIN_CAPITAL_U = getCharCodePoint("U");
const LATIN_SMALL_E = getCharCodePoint("e");
const LATIN_SMALL_U = getCharCodePoint("u");
const LEFT_CURLY_BRACKET = getCharCodePoint("{");
const LEFT_PARENTHESIS = getCharCodePoint("(");
const LEFT_SQUARE_BRACKET = getCharCodePoint("[");
const LESS_THAN = getCharCodePoint("<");
const NUMBER_SIGN = getCharCodePoint("#");
const PERCENTAGE = getCharCodePoint("%");
const PLUS_SIGN = getCharCodePoint("+");
const QUESTION = getCharCodePoint("?");
const RIGHT_CURLY_BRACKET = getCharCodePoint("}");
const RIGHT_PARENTHESIS = getCharCodePoint(")");
const RIGHT_SQUARE_BRACKET = getCharCodePoint("]");
const QUOTATION = getCharCodePoint('"');
const REVERSE_SOLIDUS = getCharCodePoint("\\");
const SOLIDUS = getCharCodePoint("/");
const COLON = getCharCodePoint(":");
const SEMICOLON = getCharCodePoint(";");

/**
 * The {@link TokenStream} class tokenizes a preprocessed CSS
 * {@link InputStream} into a sequential lookahead stream of {@link Token}
 * objects according to CSS Syntax Module Level 3.
 *
 * @public
 */
export class TokenStream extends AbstractStream<Token> {
  readonly #errors: ParserError[] = [];

  readonly #factory: TokenFactory;

  readonly #stream: InputStream;

  readonly #unicodeRangesAllowed: boolean;

  /**
   * The {@link TokenStream.errors} read-only property returns a snapshot of
   * non-fatal {@link ParserError} instances recorded during tokenization.
   */
  public get errors(): readonly ParserError[] {
    return [...this.#errors];
  }

  /**
   * The {@link TokenStream} constructor initializes a new CSS tokenizer stream
   * over `stream`.
   *
   * @param stream - The preprocessed {@link @positron/unicode#TextStream} of
   * {@link Character} objects.
   *
   * @param opts - Configuration options providing the {@link TokenFactory}.
   */
  public constructor(stream: InputStream, opts: TokenStreamOpts) {
    super();

    this.#factory = opts.factory;
    this.#stream = stream;
    this.#unicodeRangesAllowed = opts.unicodeRangesAllowed ?? false;
  }

  /**
   * Consumes an `<at-keyword-token>`, or returns `null`.
   */
  protected consumeAtKeyword(char0: Character): Nullish<AtKeywordToken> {
    const char = this.peekAtKeywordStart(char0);

    if (char) {
      const sequence = this.consumeIdentSequence(char);

      if (sequence) {
        return this.#factory.AtKeyword(sequence);
      }
    }

    return null;
  }

  /**
   * Consumes a `<CDC-token>` (`-->`), or returns `null`.
   */
  protected consumeCdc(char0: Character): Nullish<CdcToken> {
    if (
      char0.value === HYPHEN_MINUS &&
      this.peekChar(1).value === HYPHEN_MINUS &&
      this.peekChar(2).value === GREATER_THAN
    ) {
      this.consumeChars(3);

      return this.#factory.Cdc();
    }

    return null;
  }

  /**
   * Consumes a `<CDO-token>` (`<!--`), or returns `null`.
   */
  protected consumeCdo(char0: Character): Nullish<CdoToken> {
    if (
      char0.value === LESS_THAN &&
      this.peekChar(1).value === EXCLAMATION &&
      this.peekChar(2).value === HYPHEN_MINUS &&
      this.peekChar(3).value === HYPHEN_MINUS
    ) {
      this.consumeChars(4);

      return this.#factory.Cdo();
    }

    return null;
  }

  /**
   * Consumes and returns the next {@link Character}, or `EOF`.
   */
  protected consumeChar(): Character {
    return this.#stream.consume() ?? EOF;
  }

  /**
   * Consumes the current {@link Character} and peeks at the next one.
   */
  protected consumeCharAndPeek(): Character {
    this.consumeChar();

    return this.peekChar(0);
  }

  /**
   * Consumes up to `count` characters, stopping at `EOF`.
   */
  protected consumeChars(count: number): void {
    while (count-- > 0) {
      if (this.consumeChar() === EOF) {
        break;
      }
    }
  }

  /**
   * Consumes up to `count` characters and peeks at the next one.
   */
  protected consumeCharsAndPeek(count: number): Character {
    this.consumeChars(count);

    return this.peekChar(0);
  }

  /**
   * Consumes a CSS comment if present, recording an error on unclosed EOF.
   */
  protected consumeComment(char0: Character): boolean {
    if (this.isCommentStart(char0)) {
      let char = this.consumeCharsAndPeek(2);

      while (!this.isCommentEnd(char)) {
        if (char === EOF) {
          this.pushError(template`Unexpected EOF at ${0}`, undefined);

          return true;
        }

        char = this.consumeCharAndPeek();
      }

      this.consumeChars(2);

      return true;
    }

    return false;
  }

  /**
   * Consumes a single character as a `<delim-token>`.
   */
  protected consumeDelim(): DelimToken {
    return this.#factory.Delim(this.consumeChar().value);
  }

  /**
   * Consumes a backslash escape sequence into a single
   * {@link @positron/unicode#CodePoint}.
   */
  protected consumeEscapedCodePoint(): CodePoint {
    const char = this.consumeCharAndPeek(); // consume \

    if (char === EOF) {
      return this.pushError(template`Unexpected EOF at ${0}`, REPLACEMENT);
    }

    if (char.isHexDigit) {
      const digits = this.consumeHexCodePoint(char);

      if (digits !== null) {
        this.consumeWhitespaces(this.peekChar(0), 1);

        return toValidCodePoint(parseInt(String.fromCodePoint(...digits), 16));
      }
    }

    return this.consumeChar().value;
  }

  /**
   * Consumes a `<hash-token>`, or returns `null`.
   */
  protected consumeHash(char0: Character): Nullish<HashToken> {
    if (this.consumeHashStart(char0)) {
      const char = this.peekChar(0);
      const isId = this.isIdentStart(char, 0);
      const value = this.consumeIdentSequence(char);

      if (value) {
        return this.#factory.Hash(
          value,
          isId ? HASH_TYPE.Id : HASH_TYPE.Unrestricted,
        );
      }
    }

    return null;
  }

  /**
   * Consumes `#` if it starts a valid hash token, or returns `null`.
   */
  protected consumeHashStart(char0: Character): Nullish<Character> {
    return this.isHashStart(char0) ? this.consumeChar() : null;
  }

  /**
   * Consumes 1 to 6 hexadecimal digits, or returns `null`.
   */
  protected consumeHexCodePoint(
    char0: Character,
  ): Nullish<[CodePoint, ...CodePoint[]]> {
    let digits: Nullish<[CodePoint, ...CodePoint[]]> = null;
    let char = char0;

    while (char.isHexDigit) {
      if (digits === null) {
        digits = [char.value];
      } else {
        digits.push(char.value);
      }

      char = this.consumeCharAndPeek();

      if (digits.length === 6) {
        break;
      }
    }

    return digits;
  }

  /**
   * Consumes an `<ident-token>`, `<function-token>`, `<url-token>`, or
   * `<bad-url-token>`, or returns `null`.
   */
  protected consumeIdentLike(
    char0: Character,
  ): Nullish<BadUrlToken | FunctionToken | IdentToken | UrlToken> {
    if (char0.value !== HYPHEN_MINUS || this.isIdentStart(char0, 0)) {
      const sequence = this.consumeIdentSequence(char0);

      if (sequence) {
        const char = this.peekChar(0);

        return (
          this.consumeUrlOrFunction(char, sequence) ??
          this.#factory.Ident(sequence)
        );
      }
    }

    return null;
  }

  /**
   * Consumes a sequence of identifier code points and escapes, or `null`.
   */
  protected consumeIdentSequence(
    char0: Character,
  ): Nullish<[CodePoint, ...CodePoint[]]> {
    let sequence: Nullish<[CodePoint, ...CodePoint[]]> = null;
    let char = char0;

    while (char !== EOF && this.isIdentOrValidEscape(char, 0)) {
      const codePoint = char.isIdent
        ? this.consumeChar().value
        : this.consumeEscapedCodePoint();

      if (sequence === null) {
        sequence = [codePoint];
      } else {
        sequence.push(codePoint);
      }

      char = this.peekChar(0);
    }

    return sequence;
  }

  /**
   * Consumes a `<number-token>`, `<percentage-token>`, or `<dimension-token>`.
   */
  protected consumeNumeric(
    char0: Character,
  ): Nullish<DimensionToken | NumberToken | PercentageToken> {
    if (this.isNumericStart(char0)) {
      const [number, type, sign] = this.consumeNumericArgs(char0);
      const char = this.peekChar(0);

      if (char.value !== PERCENTAGE) {
        const unit = this.consumeIdentSequence(char);

        return unit
          ? this.#factory.Dimension(number, sign, type, unit)
          : this.#factory.Number(number, sign, type);
      }

      this.consumeChar();

      return this.#factory.Percentage(number, sign);
    }

    return null;
  }

  /**
   * Parses a CSS numeric literal into `[value, numericalType, sign]`.
   */
  protected consumeNumericArgs(
    char0: Character,
  ): [number, NumericalType, Nullish<NumericalSign>] {
    const number: CodePoint[] = [];
    let type: NumericalType = NUMERICAL_TYPE.Integer;
    let sign: Nullish<NumericalSign> = null;
    let char: Character = char0;

    if (char.value === PLUS_SIGN || char.value === HYPHEN_MINUS) {
      number.push(this.consumeChar().value);
      sign = char.toString() as NumericalSign;
      char = this.peekChar(0);
    }

    this.consumeDigits(number, char);
    char = this.peekChar(0);

    if (char.value === FULL_STOP && this.peekChar(1).isDigit) {
      type = NUMERICAL_TYPE.Number;
      number.push(this.consumeChar().value);
      this.consumeDigits(number, this.peekChar(0));
      char = this.peekChar(0);
    }

    if (this.isExponentStart(char)) {
      type = NUMERICAL_TYPE.Number;
      number.push(this.consumeChar().value, this.consumeChar().value);
      this.consumeDigits(number, this.peekChar(0));
    }

    return [toNumber(String.fromCodePoint(...number)), type, sign];
  }

  /**
   * Consumes a single punctuation token, or returns `null`.
   */
  protected consumePunctuation(char0: Character): Nullish<Token> {
    const { value } = char0;

    let token: Nullish<Token> = null;

    switch (value) {
      case COLON:
        token = this.#factory.Colon();
        break;
      case COMMA:
        token = this.#factory.Comma();
        break;
      case LEFT_CURLY_BRACKET:
        token = this.#factory.LeftCurlyBracket();
        break;
      case LEFT_PARENTHESIS:
        token = this.#factory.LeftParen();
        break;
      case LEFT_SQUARE_BRACKET:
        token = this.#factory.LeftSquareBracket();
        break;
      case RIGHT_CURLY_BRACKET:
        token = this.#factory.RightCurlyBracket();
        break;
      case RIGHT_PARENTHESIS:
        token = this.#factory.RightParen();
        break;
      case RIGHT_SQUARE_BRACKET:
        token = this.#factory.RightSquareBracket();
        break;
      case SEMICOLON:
        token = this.#factory.Semicolon();
        break;
    }

    if (token) {
      this.consumeChar();
    }

    return token;
  }

  /**
   * Consumes the remainder of a malformed `url(...)` up to `)` or EOF.
   */
  protected consumeRemnantsOfBadUrl(): void {
    let char: Character = this.consumeChar();

    while (char !== EOF && char.value !== RIGHT_PARENTHESIS) {
      if (this.isValidEscape(char, 0)) {
        this.consumeEscapedCodePoint();
      }

      char = this.consumeChar();
    }
  }

  /**
   * Consumes a `<string-token>` or `<bad-string-token>`, or returns `null`.
   */
  protected consumeString(
    char0: Character,
  ): Nullish<BadStringToken | StringToken> {
    if (this.isStringStart(char0)) {
      const points: Nullish<CodePoint[]> = this.consumeStringCodePoints(char0);

      return points === null
        ? this.#factory.BadString()
        : this.#factory.String(points);
    }

    return null;
  }

  /**
   * Consumes the body of a quoted string until `startDelim` or error.
   */
  protected consumeStringCodePoints(
    startDelim: Character,
  ): Nullish<CodePoint[]> {
    const points: CodePoint[] = [];
    let char: Character = this.consumeCharAndPeek(); // consume open "

    while (!char.isEqual(startDelim)) {
      if (char === EOF) {
        return this.pushError(template`Unexpected EOF at ${0}`, points);
      }

      if (char.isNewline) {
        return this.pushError(template`Unexpected newline at ${0}`, null);
      }

      if (char.value !== REVERSE_SOLIDUS) {
        points.push(this.consumeChar().value);
      } else {
        const char1 = this.peekChar(1);

        if (char1.isNewline) {
          this.consumeChars(2);
        } else if (char1 !== EOF) {
          points.push(this.consumeEscapedCodePoint());
        } else {
          this.consumeChar();
        }
      }

      char = this.peekChar(0);
    }

    this.consumeChar();

    return points;
  }

  /**
   * Consumes leading comments and returns the next CSS {@link Token}, or
   * `null`.
   */
  // eslint-disable-next-line complexity
  protected consumeToken(): Nullish<Token> {
    let char0 = this.peekChar(0);

    while (this.consumeComment(char0)) {
      char0 = this.peekChar(0);
    }

    if (char0 === EOF) {
      return null;
    }

    return (
      this.consumeWhitespaces(char0) ??
      this.consumePunctuation(char0) ??
      this.consumeString(char0) ??
      this.consumeNumeric(char0) ??
      this.consumeHash(char0) ??
      this.consumeCdo(char0) ??
      this.consumeCdc(char0) ??
      this.consumeAtKeyword(char0) ??
      this.consumeUnicodeRange(char0) ??
      this.consumeIdentLike(char0) ??
      // MUST be last
      this.consumeDelim()
    );
  }

  /**
   * Consumes a `<unicode-range-token>` if allowed, or returns `null`.
   */
  protected consumeUnicodeRange(char0: Character): Nullish<UnicodeRangeToken> {
    if (this.#unicodeRangesAllowed) {
      let char = this.peekUnicodeRangeFirstDigit(char0);

      if (char) {
        const first: CodePoint[] = this.consumeUnicodeRangeSegment(char);
        let second = first;

        if (first.includes(QUESTION)) {
          return this.#factory.UnicodeRange(
            fromHexCodePoints(
              first.map((v) => (v === QUESTION ? DIGIT_ZERO : v)),
            ),
            fromHexCodePoints(
              first.map((v) => (v === QUESTION ? LATIN_CAPITAL_F : v)),
            ),
          );
        }

        char = this.peekChar(0);

        if (char.value === HYPHEN_MINUS && this.peekChar(1).isHexDigit) {
          second = this.consumeHexCodePoint(this.consumeCharAndPeek()) ?? [];
        }

        return this.#factory.UnicodeRange(
          fromHexCodePoints(first),
          fromHexCodePoints(second),
        );
      }
    }

    return null;
  }

  /**
   * Consumes up to 6 hex digits and `?` wildcards of a unicode-range bound.
   */
  protected consumeUnicodeRangeSegment(char0: Character): CodePoint[] {
    const segment: CodePoint[] = this.consumeHexCodePoint(char0) ?? [];

    while (segment.length < 6 && this.peekChar(0).value === QUESTION) {
      segment.push(this.consumeChar().value);
    }

    return segment;
  }

  /**
   * Consumes an unquoted `url(...)` body into a `<url-token>` or
   * `<bad-url-token>`.
   */
  protected consumeUrl(char0: Character): BadUrlToken | UrlToken {
    const sequence: CodePoint[] = [];
    let char = this.consumeWhitespacesAndPeek(char0);
    let isWhitespace = false;

    do {
      if (char.value === RIGHT_PARENTHESIS) {
        this.consumeChar();

        return this.#factory.Url(sequence);
      }

      if (!isWhitespace && char.isWhitespace) {
        char = this.consumeWhitespacesAndPeek(char);
        isWhitespace = true;

        continue;
      }

      if (!isWhitespace) {
        const codePoint = this.consumeUrlCodePoint(char);

        if (codePoint) {
          sequence.push(codePoint);
          char = this.peekChar(0);

          continue;
        }
      }

      this.pushError(template`Invalid URL character at ${0}`, null);
      this.consumeRemnantsOfBadUrl();
      break;
    } while (char !== EOF);

    return this.#factory.BadUrl();
  }

  /**
   * Consumes a single valid unquoted URL code point or escape, or `null`.
   */
  protected consumeUrlCodePoint(char: Character): Nullish<CodePoint> {
    if (char.value === REVERSE_SOLIDUS && this.isValidEscape(char, 0)) {
      return this.consumeEscapedCodePoint();
    }

    if (char.value !== REVERSE_SOLIDUS && this.isValidUrlCharacter(char)) {
      return this.consumeChar().value;
    }

    return null;
  }

  /**
   * Consumes a `<function-token>` or `<url-token>` when `(` follows `sequence`.
   */
  protected consumeUrlOrFunction(
    char0: Character,
    sequence: CodePoint[],
  ): Nullish<BadUrlToken | FunctionToken | UrlToken> {
    let char = char0;

    if (char.value === LEFT_PARENTHESIS && isUrlSequence(sequence)) {
      char = this.consumeCharAndPeek();
      char = this.consumeWhitespacesAndPeek(char);

      return this.isStringStart(char)
        ? this.#factory.Function(sequence)
        : this.consumeUrl(char);
    }

    if (char.value === LEFT_PARENTHESIS) {
      this.consumeChar();

      return this.#factory.Function(sequence);
    }

    return null;
  }

  /**
   * Consumes up to `count` whitespace characters as a `<whitespace-token>`.
   */
  protected consumeWhitespaces(
    char0: Character,
    count: number = Infinity,
  ): Nullish<WhitespaceToken> {
    let char: Character = char0;

    if (char.isWhitespace) {
      while (count-- > 0 && char !== EOF && char.isWhitespace) {
        char = this.consumeCharAndPeek();
      }

      return this.#factory.Whitespace();
    }

    return null;
  }

  /**
   * Consumes consecutive whitespace characters and peeks at the next one.
   */
  protected consumeWhitespacesAndPeek(char0: Character): Character {
    this.consumeWhitespaces(char0);

    return this.peekChar(0);
  }

  /**
   * Checks whether `char0` and the next character end a CSS comment.
   */
  protected isCommentEnd(char0: Character): boolean {
    return char0.value === ASTERISK && this.peekChar(1).value === SOLIDUS;
  }

  /**
   * Checks whether `char0` and the next character start a CSS comment.
   */
  protected isCommentStart(char0: Character): boolean {
    return char0.value === SOLIDUS && this.peekChar(1).value === ASTERISK;
  }

  protected isExponentStart(char0: Character): boolean {
    if (char0.value === LATIN_CAPITAL_E || char0.value === LATIN_SMALL_E) {
      const char1 = this.peekChar(1);

      if (char1.isDigit) {
        return true;
      }

      return (
        (char1.value === PLUS_SIGN || char1.value === HYPHEN_MINUS) &&
        this.peekChar(2).isDigit
      );
    }

    return false;
  }

  /**
   * Checks whether `char0` is `#` followed by an identifier character or
   * escape.
   */
  protected isHashStart(char0: Character): boolean {
    return (
      char0.value === NUMBER_SIGN &&
      this.isIdentOrValidEscape(this.peekChar(1), 1)
    );
  }

  /**
   * Checks whether `char` at `nth` is an ident code point or valid escape.
   */
  protected isIdentOrValidEscape(char: Character, nth: number): boolean {
    return char.isIdent || this.isValidEscape(char, nth);
  }

  /**
   * Checks whether the stream at `nth` starts a CSS identifier sequence.
   */
  protected isIdentStart(char: Character, nth: number): boolean {
    if (char.value === HYPHEN_MINUS) {
      const char1 = this.peekChar(nth + 1);

      return (
        char1.value === HYPHEN_MINUS ||
        this.isIdentStartOrValidEscape(char1, nth + 1)
      );
    }

    return this.isIdentStartOrValidEscape(char, nth);
  }

  /**
   * Checks whether `char` at `nth` is an ident-start code point or valid
   * escape.
   */
  protected isIdentStartOrValidEscape(char: Character, nth: number): boolean {
    return char.isIdentStart || this.isValidEscape(char, nth);
  }

  /**
   * Checks whether `char0` starts a CSS number literal.
   */
  protected isNumericStart(char0: Character): boolean {
    return char0.isDigit || (char0.isNumericStart && this.peekChar(1).isDigit);
  }

  /**
   * Checks whether `char0` is a single or double quote.
   */
  protected isStringStart(char0: Character) {
    return char0.value === APOSTROPHE || char0.value === QUOTATION;
  }

  /**
   * Checks whether `char0` starts a `U+` / `u+` unicode-range token.
   */
  protected isUnicodeRangeStart(char0: Character): boolean {
    return (
      (char0.value === LATIN_CAPITAL_U || char0.value === LATIN_SMALL_U) &&
      this.peekChar(1).value === PLUS_SIGN &&
      (this.peekChar(2).value === QUESTION || this.peekChar(2).isHexDigit)
    );
  }

  /**
   * Checks whether `char` at `nth` is `\` not followed by a newline.
   */
  protected isValidEscape(char: Character, nth: number): boolean {
    return char.value === REVERSE_SOLIDUS && !this.peekChar(nth + 1).isNewline;
  }

  /**
   * Checks whether `char0` is allowed unescaped inside an unquoted `url(...)`.
   */
  protected isValidUrlCharacter(char0: Character): boolean {
    return (
      char0 !== EOF &&
      char0.value !== QUOTATION &&
      char0.value !== RIGHT_PARENTHESIS &&
      char0.value !== APOSTROPHE &&
      !char0.isNonPrintable &&
      !char0.isWhitespace
    );
  }

  /**
   * {@inheritDoc @positron/data-structures#AbstractStream.next}
   */
  protected next(): Nullish<Token> {
    return this.consumeToken();
  }

  /**
   * Consumes `@` and returns the first identifier character, or `null`.
   */
  protected peekAtKeywordStart(char0: Character): Nullish<Character> {
    return char0.value === COMMERCIAL_AT &&
      this.isIdentStart(this.peekChar(1), 1)
      ? this.consumeCharAndPeek()
      : null;
  }

  /**
   * Peeks at lookahead offset `nth`, returning `EOF` at end of input.
   */
  protected peekChar(nth: number): Character {
    return this.#stream.lookahead(nth) ?? EOF;
  }

  /**
   * Consumes `U+` / `u+` and returns the first range digit, or `null`.
   */
  protected peekUnicodeRangeFirstDigit(char0: Character): Nullish<Character> {
    return this.isUnicodeRangeStart(char0) ? this.consumeCharsAndPeek(2) : null;
  }

  /**
   * Records a non-fatal {@link ParserError} at the current stream offset.
   */
  protected pushError<TValue>(
    message: (at: number) => string,
    value: TValue,
  ): TValue {
    this.#errors.push(new ParserError(message, this.#stream.index));

    return value;
  }

  // for optimization purposes digits here is mutable.
  private consumeDigits(digits: CodePoint[], char0: Character) {
    let char = char0;

    while (char.isDigit) {
      digits.push(this.consumeChar().value);
      char = this.peekChar(0);
    }

    return digits;
  }
}
