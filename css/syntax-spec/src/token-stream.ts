import type { Stream } from "@positron/data-structures";

import type { Token } from "./token/token";

/**
 * The {@link TokenStream} interface represents a sequential
 * {@link @positron/data-structures#Stream} of CSS {@link Token} items with
 * mark-and-rewind and discard capabilities defined by CSS Syntax Module Level
 * 3.
 *
 * @public
 */
export interface TokenStream extends Stream<Token> {
  /**
   * The {@link TokenStream.index} read-only property returns the zero-based
   * index of the next token to be consumed.
   */
  readonly index: number;

  /**
   * The {@link TokenStream.discard} method discards all tokens before the
   * current cursor position (or before the earliest active mark) so their
   * backing memory can be reclaimed.
   */
  discard(): void;

  /**
   * The {@link TokenStream.discardMark} method removes the most recently
   * pushed mark from the mark stack without rewinding the stream position.
   */
  discardMark(): void;

  /**
   * The {@link TokenStream.popMark} method removes the most recently pushed
   * mark from the mark stack and rewinds the stream position back to it.
   */
  popMark(): void;

  /**
   * The {@link TokenStream.pushMark} method pushes the current stream position
   * onto the mark stack for potential backtracking.
   */
  pushMark(): void;
}
