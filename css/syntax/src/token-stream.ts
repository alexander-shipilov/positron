import type { CodePoint } from "@positron/unicode";
import type { Nullish } from "@positron/utils";
import { AbstractStream } from "@positron/data-structures";
import { ASTERISK, NULL, SOLIDUS } from "@positron/unicode";
import { never } from "@positron/utils";

import type { CssInputStream, CssParserErrorName } from "./@x/syntax-spec";
import type { CommentStart } from "./input-scanner/comment-start";
import type { InputHead } from "./input-scanner/input-head";
import type { InputScanner } from "./input-scanner/input-scanner";
import type { TokenBuffer } from "./token-buffer/token-buffer";
import type { TokenStreamOptions } from "./token-stream-options";
import type { TokenValue } from "./token-value/token-value";
import { encode } from "./encode";
import { ERROR } from "./error";
import { ParserError } from "./parser-error/parser-error";
import { DELIM_TOKEN } from "./token/delim-token";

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

  protected consumeComment(scanner: InputScanner<CommentStart>): InputHead {
    let codePoint = scanner.skip(2).lookahead();

    for (;;) {
      if (scanner.is(codePoint, NULL)) {
        this.error(ERROR.EofInComment);
        break;
      }

      if (scanner.is(codePoint, ASTERISK) && scanner.isCommentEnd(codePoint)) {
        codePoint = scanner.skip(2).lookahead();
        break;
      }

      codePoint = scanner.skip().lookahead();
    }

    return codePoint;
  }

  protected consumeDelim(codePoint: CodePoint): TokenValue {
    const value = encode(DELIM_TOKEN, codePoint);

    this.#buffer.writeToken(value);

    return value;
  }

  protected consumeToken(): Nullish<TokenValue> {
    const s = this.#scanner;
    let codePoint = s.lookahead();

    while (s.is(codePoint, SOLIDUS) && s.isCommentStart(codePoint)) {
      codePoint = this.consumeComment(s);
    }

    if (codePoint === NULL) {
      return null;
    }

    switch (codePoint) {
      default:
        return never();
    }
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
