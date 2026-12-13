import type { CodePoint } from "@positron/unicode";
import type { Nullish } from "@positron/utils";
import { AbstractStream } from "@positron/data-structures";
import {
  ASTERISK,
  LEFT_CURLY_BRACKET,
  LEFT_PARENTHESIS,
  LEFT_SQUARE_BRACKET,
  NULL,
  RIGHT_CURLY_BRACKET,
  RIGHT_PARENTHESIS,
  RIGHT_SQUARE_BRACKET,
  SOLIDUS,
} from "@positron/unicode";

import type { CssInputStream, CssParserErrorName } from "./@x/syntax-spec";
import type { CommentStart } from "./input-scanner/comment-start";
import type { Input } from "./input-scanner/input";
import type { InputNext } from "./input-scanner/input-next";
import type { InputScanner } from "./input-scanner/input-scanner";
import type { Quote } from "./shared/quote";
import type { Whitespace } from "./shared/whitespace";
import type { TokenBuffer } from "./token-buffer/token-buffer";
import type { TokenStreamOptions } from "./token-stream-options";
import type { TokenValue } from "./token-value/token-value";
import type { MarkerToken } from "./token/marker-token";
import { encode } from "./encode";
import { ERROR } from "./error";
import { ParserError } from "./parser-error/parser-error";
import { BAD_STRING_TOKEN } from "./token/bad-string-token";
import { DELIM_TOKEN } from "./token/delim-token";
import { LEFT_CURLY_BRACKET_TOKEN } from "./token/left-curly-bracket-token";
import { LEFT_PAREN_TOKEN } from "./token/left-paren-token";
import { LEFT_SQUARE_BRACKET_TOKEN } from "./token/left-square-bracket-token";
import { RIGHT_CURLY_BRACKET_TOKEN } from "./token/right-curly-bracket-token";
import { RIGHT_PAREN_TOKEN } from "./token/right-paren-token";
import { RIGHT_SQUARE_BRACKET_TOKEN } from "./token/right-square-bracket-token";
import { STRING_TOKEN } from "./token/string-token";
import { WHITESPACE_TOKEN } from "./token/whitespace-token";

export class TokenStream extends AbstractStream<TokenValue> {
  readonly #buffer: TokenBuffer;

  readonly #options: TokenStreamOptions;

  readonly #scanner: InputScanner;

  public constructor(stream: CssInputStream, options: TokenStreamOptions) {
    super();

    this.#options = options;
    this.#scanner = new options.Scanner(stream);
    this.#buffer = new options.Buffer();
  }

  protected consumeComment(scanner: InputScanner<CommentStart>): InputNext {
    let next = scanner.skip(2).next();

    for (;;) {
      if (scanner.is(next, NULL)) {
        this.error(ERROR.EofInComment);
        break;
      }

      if (scanner.is(next, ASTERISK) && scanner.isCommentEnd(next)) {
        next = scanner.skip(2).next();
        break;
      }

      next = scanner.skip().next();
    }

    return next;
  }

  protected consumeDelim(codePoint: CodePoint): TokenValue {
    const value = encode(DELIM_TOKEN, codePoint);

    this.#buffer.writeToken(value);

    return value;
  }

  protected consumeMarker(token: MarkerToken): TokenValue {
    const value = encode(token, NULL);

    this.#buffer.writeToken(value);

    return value;
  }

  protected consumeString(
    quote: InputNext<Quote>,
    scanner: InputScanner,
  ): TokenValue {
    const value = encode(STRING_TOKEN, quote);
    let next = scanner.skip().next();

    this.#buffer.writeToken(value);

    for (;;) {
      if (scanner.is(next, quote)) {
        scanner.skip();
        break;
      }

      if (scanner.isNewline(next)) {
        this.error(ERROR.BadString);

        return this.consumeMarker(BAD_STRING_TOKEN);
      }

      if (scanner.isEof(next)) {
        this.error(ERROR.EofInString);
        break;
      }

      next = scanner.skip().next();
    }

    return value;
  }

  protected consumeToken(): Nullish<TokenValue> {
    const scanner = this.#scanner;
    let next = scanner.next();

    while (scanner.is(next, SOLIDUS) && scanner.isCommentStart(next)) {
      next = this.consumeComment(scanner);
    }

    if (scanner.isEof(next)) {
      return null;
    }

    switch (true) {
      case scanner.is(next, LEFT_CURLY_BRACKET):
        return this.consumeMarker(LEFT_CURLY_BRACKET_TOKEN);
      case scanner.is(next, LEFT_PARENTHESIS):
        return this.consumeMarker(LEFT_PAREN_TOKEN);
      case scanner.is(next, LEFT_SQUARE_BRACKET):
        return this.consumeMarker(LEFT_SQUARE_BRACKET_TOKEN);
      case scanner.is(next, RIGHT_CURLY_BRACKET):
        return this.consumeMarker(RIGHT_CURLY_BRACKET_TOKEN);
      case scanner.is(next, RIGHT_PARENTHESIS):
        return this.consumeMarker(RIGHT_PAREN_TOKEN);
      case scanner.is(next, RIGHT_SQUARE_BRACKET):
        return this.consumeMarker(RIGHT_SQUARE_BRACKET_TOKEN);
      case scanner.isQuote(next):
        return this.consumeString(next, scanner);
      case scanner.isWhitespace(next):
        return this.consumeWhitespace(scanner);
      default:
        return this.consumeDelim(next);
    }
  }

  protected consumeWhitespace(
    scanner: InputScanner<Input<[Whitespace]>>,
  ): TokenValue {
    let next = scanner.skip().next();

    while (scanner.isWhitespace(next)) {
      next = scanner.skip().next();
    }

    return this.consumeMarker(WHITESPACE_TOKEN);
  }

  protected error(name: CssParserErrorName) {
    if (this.#options.onError) {
      const Error = this.#options.Error ?? ParserError;

      this.#options.onError(new Error(name, this.#scanner));
    }
  }

  protected next(): Nullish<TokenValue> {
    return this.consumeToken();
  }
}
