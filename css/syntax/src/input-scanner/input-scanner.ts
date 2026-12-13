import type {
  Asterisk,
  CodePoint,
  HyphenMinus,
  LatinLetterE,
  LatinLetterU,
  LessThanSign,
  NumberSign,
  ReverseSolidus,
  Solidus,
} from "@positron/unicode";

import type { InputLocation } from "../input-location/input-location";
import type { Digit } from "../shared/digit";
import type { Eof } from "../shared/eof";
import type { HexDigit } from "../shared/hex-digit";
import type { Ident } from "../shared/ident";
import type { IdentLikeFirst } from "../shared/ident-like-first";
import type { IdentStart } from "../shared/ident-start";
import type { Newline } from "../shared/newline";
import type { NonPrintable } from "../shared/non-printable";
import type { NumericFirst } from "../shared/numeric-first";
import type { Quote } from "../shared/quote";
import type { Whitespace } from "../shared/whitespace";

import type { Cdc } from "./cdc";
import type { Cdo } from "./cdo";
import type { CommentEnd } from "./comment-end";
import type { CommentStart } from "./comment-start";
import type { Escape } from "./escape";
import type { Exponent } from "./exponent";
import type { Hash } from "./hash";
import type { HexEscape } from "./hex-escape";
import type { IdentLike } from "./ident-like";
import type { Input } from "./input";
import type { InputNext } from "./input-next";
import type { InputTail1 } from "./input-tail1";
import type { InputTail2 } from "./input-tail2";
import type { InputTail3 } from "./input-tail3";
import type { Numeric } from "./numeric";
import type { UnicodeRange } from "./unicode-range";
import type { Url } from "./url";

/**
 * The {@link InputScanner} interface represents a typestate-tracked code-point
 * cursor that advances through an {@link InputStream}.
 *
 * @typeParam TAhead - The tuple of proven upcoming
 * {@link @positron/unicode#CodePoint} types at the current cursor position.
 *
 * @public
 */
export interface InputScanner<
  TInput extends Input = Input,
> extends InputLocation {
  /**
   * The {@link InputScanner.is} type-guard method determines whether input
   * `next` is the specifier code point.
   */
  is<TPoint extends CodePoint>(
    next: InputNext,
    codePoint: TPoint,
  ): next is InputNext<TPoint>;

  /**
   * The {@link InputScanner.isCdc} type-guard method determines whether
   * this scanner is positioned at the start of `<CDC-token>`.
   */
  isCdc(next: InputNext<HyphenMinus>): this is InputScanner<Input<Cdc>>;

  /**
   * The {@link InputScanner.isCdo} type-guard method determines whether
   * this scanner is positioned at the start of `<CDO-token>`.
   */
  isCdo(next: InputNext<LessThanSign>): this is InputScanner<Input<Cdo>>;

  /**
   * The {@link InputScanner.isCommentEnd} type-guard method determines
   * whether this scanner is positioned at the start of `*\/` sequence.
   */
  isCommentEnd(
    next: InputNext<Asterisk>,
  ): this is InputScanner<Input<CommentEnd>>;

  /**
   * The {@link InputScanner.isCommentStart} type-guard method determines
   * whether this scanner is positioned at the start of `/*` sequence.
   */
  isCommentStart(
    next: InputNext<Solidus>,
  ): this is InputScanner<Input<CommentStart>>;

  /**
   * The {@link InputScanner.isDigit} type-guard method determines whether this
   * scanner is positioned at the `<digit>` code point.
   */
  isDigit(next: InputNext): this is InputScanner<Input<[Digit]>>;

  /**
   * The {@link InputScanner.isEof} type-guard method determines whether
   * this scanner is positioned at the EOF.
   */
  isEof(next: InputNext): next is InputNext<Eof>;

  /**
   * The {@link InputScanner.isEscape} type-guard method determines whether
   * this scanner is positioned at a valid escape sequence.
   */
  isEscape(
    next: InputNext<ReverseSolidus>,
  ): this is InputScanner<Input<Escape>>;

  /**
   * The {@link InputScanner.isExponent} type-guard method determines whether
   * this scanner is positioned at a numeric exponent.
   */
  isExponent(
    next: InputNext<LatinLetterE>,
  ): this is InputScanner<Input<Exponent>>;

  /**
   * The {@link InputScanner.isHash} type-guard method determines whether this
   * scanner is positioned at the start of a `<hash-token>`.
   */
  isHash(next: InputNext<NumberSign>): this is InputScanner<Input<Hash>>;

  /**
   * The {@link InputScanner.isHexDigit} type-guard method determines whether
   * this scanner is positioned at the `<hex-digit>` code point.
   */
  isHexDigit(next: InputNext): this is InputScanner<Input<[HexDigit]>>;

  /**
   * The {@link InputScanner.isHexEscape} type-guard method determines whether
   * this scanner is positioned at the start of hex-escape sequence.
   */
  isHexEscape(next: ReverseSolidus): this is InputScanner<Input<HexEscape>>;

  /**
   * The {@link InputScanner.isIdent} type-guard method determines whether this
   * scanner is positioned at the `<ident>` code point.
   */
  isIdent(next: InputNext): this is InputScanner<Input<[Ident]>>;

  /**
   * The {@link InputScanner.isIdentLike} type-guard method determines whether
   * this scanner is positioned at the start of indent-like sequence.
   */
  isIdentLike(
    next: InputNext<IdentLikeFirst>,
  ): this is InputScanner<Input<IdentLike>>;

  /**
   * The {@link InputScanner.isIdentStart} type-guard method determines whether
   * this scanner is positioned at the `<indent-start>` code point.
   */
  isIdentStart(next: InputNext): this is InputScanner<Input<[IdentStart]>>;

  /**
   * The {@link InputScanner.isNewline} type-guard method determines whether
   * this scanner is positioned at the line terminator.
   */
  isNewline(next: InputNext): next is InputNext<Newline>;

  /**
   * The {@link InputScanner.isNonPrintable} type-guard method determines
   * whether this scanner is positioned at the `<non-printable>` code point.
   */
  isNonPrintable(next: InputNext): this is InputScanner<Input<[NonPrintable]>>;

  /**
   * The {@link InputScanner.isNumeric} type-guard method determines whether
   * this scanner is positioned at the start of numeric token.
   */
  isNumeric(
    next: InputNext<NumericFirst>,
  ): this is InputScanner<Input<Numeric>>;

  /**
   * The {@link InputScanner.isQuote} type-guard method determines whether
   * this scanner is positioned at the quote symbol.
   */
  isQuote(next: InputNext): next is InputNext<Quote>;

  /**
   * The {@link InputScanner.isUnicodeRange} type-guard method determines
   * whether this scanner is positioned at the start of `<unicode-range>` token.
   */
  isUnicodeRange(
    next: InputNext<LatinLetterU>,
  ): this is InputScanner<Input<UnicodeRange>>;

  /**
   * The {@link InputScanner.isUrl} type-guard method determines whether
   * this scanner is positioned at the start of url-like token.
   */
  isUrl(next: InputNext<LatinLetterU>): this is InputScanner<Input<Url>>;

  /**
   * The {@link InputScanner.isWhitespace} type-guard method determines whether
   * this scanner is positioned at the `<whitespace>` code point.
   */
  isWhitespace(next: InputNext): this is InputScanner<Input<[Whitespace]>>;

  /**
   * The {@link InputScanner.(lookahead:1)} method returns the proven code
   * oint at offset `0`.
   *
   * @param nth - The zero-based offset (`0`).
   *
   * @returns The upcoming {@link @positron/unicode#CodePoint} at offset `0`.
   */
  next(nth?: 0): InputNext<TInput[0]>;

  /**
   * The {@link InputScanner.(lookahead:2)} method returns the proven code
   * point at offset `1`.
   *
   * @param nth - The offset `1`.
   *
   * @returns The upcoming {@link @positron/unicode#CodePoint} at offset `1`.
   */
  next(nth: 1): TInput[1];

  /**
   * The {@link InputScanner.(lookahead:3)} method returns the proven code
   * point at offset `2`.
   *
   * @param nth - The offset `2`.
   *
   * @returns The upcoming {@link @positron/unicode#CodePoint} at offset `2`.
   */
  next(nth: 2): TInput[2];

  /**
   * The {@link InputScanner.(lookahead:4)} method returns the code point at
   * arbitrary zero-based offset `nth` (or `CodePoint<0>` at EOF).
   *
   * @param nth - The zero-based lookahead offset.
   *
   * @returns The {@link @positron/unicode#CodePoint} at offset `nth`.
   */
  next(nth: number): CodePoint;

  /**
   * The {@link InputScanner.(skip:1)} method consumes `1` code point.
   *
   * @param count - The number of code points to consume (`1`).
   *
   * @returns The scanner with lookahead shifted by `1`.
   */
  skip(count?: 1): InputScanner<InputTail1<TInput>>;

  /**
   * The {@link InputScanner.(skip:2)} method consumes `2` code points.
   *
   * @param count - The number of code points to consume (`2`).
   *
   * @returns The scanner with lookahead shifted by `2`.
   */
  skip(count: 2): InputScanner<InputTail2<TInput>>;

  /**
   * The {@link InputScanner.(skip:3)} method consumes `3` code points.
   *
   * @param count - The number of code points to consume (`3`).
   *
   * @returns The scanner with lookahead shifted by `3`.
   */
  skip(count: 3): InputScanner<InputTail3<TInput>>;

  /**
   * The {@link InputScanner.(skip:4)} method consumes `count` code points.
   *
   * @param count - The number of code points to consume.
   *
   * @returns An unnarrowed {@link InputScanner}.
   */
  skip(count: number): InputScanner;
}
