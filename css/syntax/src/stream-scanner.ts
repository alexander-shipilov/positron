import type { InputStream } from "@positron/css-syntax-spec";
import type { CodePoint } from "@positron/unicode";
import {
  ASTERISK,
  EXCLAMATION_MARK,
  FULL_STOP,
  GREATER_THAN_SIGN,
  HYPHEN_MINUS,
  LATIN_CAPITAL_LETTER_L,
  LATIN_CAPITAL_LETTER_R,
  LEFT_PARENTHESIS,
  LINE_FEED,
  NULL,
  PLUS_SIGN,
  REVERSE_SOLIDUS,
  SOLIDUS,
} from "@positron/unicode";

import type { Cdc } from "./input-scanner/cdc";
import type { Cdo } from "./input-scanner/cdo";
import type { CommentEnd } from "./input-scanner/comment-end";
import type { CommentStart } from "./input-scanner/comment-start";
import type { Escape } from "./input-scanner/escape";
import type { Exponent } from "./input-scanner/exponent";
import type { Hash } from "./input-scanner/hash";
import type { HexEscape } from "./input-scanner/hex-escape";
import type { IdentLike } from "./input-scanner/ident-like";
import type { Input } from "./input-scanner/input";
import type { InputNext } from "./input-scanner/input-next";
import type { InputScanner } from "./input-scanner/input-scanner";
import type { InputTail1 } from "./input-scanner/input-tail1";
import type { InputTail2 } from "./input-scanner/input-tail2";
import type { InputTail3 } from "./input-scanner/input-tail3";
import type { Numeric } from "./input-scanner/numeric";
import type { UnicodeRange } from "./input-scanner/unicode-range";
import type { Url } from "./input-scanner/url";
import type { Digit } from "./shared/digit";
import type { Eof } from "./shared/eof";
import type { HexDigit } from "./shared/hex-digit";
import type { Ident } from "./shared/ident";
import type { IdentLikeFirst } from "./shared/ident-like-first";
import type { IdentStart } from "./shared/ident-start";
import type { Newline } from "./shared/newline";
import type { NonPrintable } from "./shared/non-printable";
import type { NumericFirst } from "./shared/numeric-first";
import type { Quote } from "./shared/quote";
import type { Whitespace } from "./shared/whitespace";
import { isDigit } from "./shared/is-digit";
import { isEof } from "./shared/is-eof";
import { isHexDigit } from "./shared/is-hex-digit";
import { isIdent } from "./shared/is-ident";
import { isIdentStart } from "./shared/is-ident-start";
import { isLetter } from "./shared/is-letter";
import { isNewline } from "./shared/is-newline";
import { isNonPrintable } from "./shared/is-non-printable";
import { isQuote } from "./shared/is-quote";
import { isSign } from "./shared/is-sign";
import { isWhitespace } from "./shared/is-whitespace";

export class StreamScanner<
  TInput extends Input = Input,
> implements InputScanner<TInput> {
  readonly #stream: InputStream;

  public get column(): number {
    return this.#stream.column;
  }

  public get index(): number {
    return this.#stream.line;
  }

  public get line(): number {
    return this.#stream.line;
  }

  public constructor(stream: InputStream) {
    this.#stream = stream;
  }

  public is<TPoint extends CodePoint>(
    next: InputNext,
    codePoint: TPoint,
  ): next is InputNext<TPoint> {
    return (next as CodePoint) === codePoint;
  }

  /**
   * {@inheritDoc InputScanner.isCdc}
   */
  public isCdc(): this is InputScanner<Input<Cdc>> {
    return this.next(1) === HYPHEN_MINUS && this.next(2) === GREATER_THAN_SIGN;
  }
  /**
   * {@inheritDoc InputScanner.isCdo}
   */
  public isCdo(): this is InputScanner<Input<Cdo>> {
    return (
      this.next(1) === EXCLAMATION_MARK &&
      this.next(2) === HYPHEN_MINUS &&
      this.next(3) === HYPHEN_MINUS
    );
  }

  /**
   * {@inheritDoc InputScanner.isCommentEnd}
   */
  public isCommentEnd(): this is InputScanner<Input<CommentEnd>> {
    return this.next(1) === SOLIDUS;
  }

  /**
   * {@inheritDoc InputScanner.isCommentStart}
   */
  public isCommentStart(): this is InputScanner<Input<CommentStart>> {
    return this.next(1) === ASTERISK;
  }

  /**
   * {@inheritDoc InputScanner.isDigit}
   */
  public isDigit(codePoint: InputNext): this is InputScanner<Input<[Digit]>> {
    return isDigit(codePoint);
  }

  /**
   * {@inheritDoc InputScanner.isEof}
   */
  public isEof(next: InputNext): next is InputNext<Eof> {
    return isEof(next);
  }

  /**
   * {@inheritDoc InputScanner.isEscape}
   */
  public isEscape(): this is InputScanner<Input<Escape>> {
    return this.isEscapeAt(1);
  }

  /**
   * {@inheritDoc InputScanner.isExponent}
   */
  public isExponent(): this is InputScanner<Input<Exponent>> {
    return this.isSignNumberAt(1);
  }
  /**
   * {@inheritDoc InputScanner.isHash}
   */
  public isHash(): this is InputScanner<Input<Hash>> {
    return this.isIdentLikeAt(this.next(1), 1);
  }

  /**
   * {@inheritDoc InputScanner.isHexDigit}
   */
  public isHexDigit(
    codePoint: InputNext,
  ): this is InputScanner<Input<[HexDigit]>> {
    return isHexDigit(codePoint);
  }

  /**
   * {@inheritDoc InputScanner.isHexEscape}
   */
  public isHexEscape(): this is InputScanner<Input<HexEscape>> {
    return isHexDigit(this.next(1));
  }

  /**
   * {@inheritDoc InputScanner.isIdent}
   */
  public isIdent(codePoint: InputNext): this is InputScanner<Input<[Ident]>> {
    return isIdent(codePoint);
  }

  /**
   * {@inheritDoc InputScanner.isIdentLike}
   */
  public isIdentLike(
    codePoint: InputNext<IdentLikeFirst>,
  ): this is InputScanner<Input<IdentLike>> {
    return this.isIdentLikeAt(codePoint, 0);
  }

  /**
   * {@inheritDoc InputScanner.isIdentStart}
   */
  public isIdentStart(
    codePoint: InputNext,
  ): this is InputScanner<Input<[IdentStart]>> {
    return isIdentStart(codePoint);
  }

  /**
   * {@inheritDoc InputScanner.isNewline}
   */
  public isNewline(next: InputNext): next is InputNext<Newline> {
    return isNewline(next);
  }

  /**
   * {@inheritDoc InputScanner.isNonPrintable}
   */
  public isNonPrintable(
    codePoint: InputNext,
  ): this is InputScanner<Input<[NonPrintable]>> {
    return isNonPrintable(codePoint);
  }

  /**
   * {@inheritDoc InputScanner.isNumber}
   */
  public isNumeric(
    codePoint: InputNext<NumericFirst>,
  ): this is InputScanner<Input<Numeric>> {
    return isSign(codePoint)
      ? this.isDotNumberAt(this.next(1), 1)
      : this.isDotNumberAt(codePoint, 0);
  }

  /**
   * {@inheritDoc InputScanner.isQuote}
   */
  public isQuote(next: InputNext): next is InputNext<Quote> {
    return isQuote(next);
  }

  /**
   * {@inheritDoc InputScanner.isUnicodeRange}
   */
  public isUnicodeRange(): this is InputScanner<Input<UnicodeRange>> {
    return this.next(1) === PLUS_SIGN && isHexDigit(this.next(2));
  }

  /**
   * {@inheritDoc InputScanner.isUrl}
   */
  public isUrl(): this is InputScanner<Input<Url>> {
    return (
      isLetter(this.next(1), LATIN_CAPITAL_LETTER_R) &&
      isLetter(this.next(2), LATIN_CAPITAL_LETTER_L) &&
      this.next(3) === LEFT_PARENTHESIS
    );
  }

  /**
   * {@inheritDoc InputScanner.isWhitespace}
   */
  public isWhitespace(
    codePoint: InputNext,
  ): this is InputScanner<[Whitespace]> {
    return isWhitespace(codePoint);
  }

  /**
   * {@inheritDoc InputScanner.(lookahead:1)}
   */
  public next(nth?: 0): InputNext<TInput[0]>;
  /**
   * {@inheritDoc InputScanner.(lookahead:2)}
   */
  public next(nth: 1): TInput[1];
  /**
   * {@inheritDoc InputScanner.(lookahead:3)}
   */
  public next(nth: 2): TInput[2];
  /**
   * {@inheritDoc InputScanner.(lookahead:4)}
   */
  public next(nth: number): CodePoint;
  public next(nth: number = 0): CodePoint {
    return this.#stream.lookahead(nth) ?? NULL;
  }

  /**
   * {@inheritDoc InputScanner.(consume:1)}
   */
  public skip(count?: 1): InputScanner<InputTail1<TInput>>;
  /**
   * {@inheritDoc InputScanner.(consume:2)}
   */
  public skip(count: 2): InputScanner<InputTail2<TInput>>;
  /**
   * {@inheritDoc InputScanner.(consume:3)}
   */
  public skip(count: 3): InputScanner<InputTail3<TInput>>;
  /**
   * {@inheritDoc InputScanner.(consume:4)}
   */
  public skip(count: number): InputScanner;
  public skip(count: number = 1): InputScanner {
    const stream = this.#stream;

    while (count-- > 0) {
      stream.consume();
    }

    return this;
  }

  /**
   *
   */
  protected isDotNumberAt(codePoint: CodePoint, at: number): boolean {
    return codePoint === FULL_STOP
      ? isDigit(this.next(at + 1))
      : isDigit(codePoint);
  }

  /**
   *
   */
  protected isEscapeAt(at: number): boolean {
    return this.next(at) !== LINE_FEED;
  }

  /**
   *
   */
  protected isIdentLikeAt(
    codePoint: CodePoint,
    at: number,
  ): this is InputScanner<IdentLike> {
    let nth = at;

    if (codePoint === HYPHEN_MINUS) {
      if ((codePoint = this.next((nth = nth + 1))) === HYPHEN_MINUS) {
        return true;
      }
    }

    return codePoint === REVERSE_SOLIDUS
      ? this.isEscapeAt(nth + 1)
      : isIdentStart(codePoint);
  }

  /**
   *
   */
  protected isSignNumberAt(at: number): boolean {
    const codePoint = this.next(at);

    return isSign(codePoint) ? isDigit(this.next(at + 1)) : isDigit(codePoint);
  }
}
