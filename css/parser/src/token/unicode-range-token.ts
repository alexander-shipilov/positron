import type { CodePoint } from "@positron/unicode";

import type { TokenKindUnicodeRange } from "../token-kind/token-kind-unicode-range";

import type { GenericToken } from "./generic-token";

/**
 * The {@link UnicodeRangeToken} interface represents a CSS
 * `<unicode-range-token>` spanning `[start, end]`.
 *
 * @public
 */
export interface UnicodeRangeToken extends GenericToken<TokenKindUnicodeRange> {
  /**
   * The {@link UnicodeRangeToken.end} read-only property returns the inclusive
   * ending {@link @positron/unicode#CodePoint} of the range.
   */
  readonly end: CodePoint;

  /**
   * The {@link UnicodeRangeToken.start} read-only property returns the
   * inclusive starting {@link @positron/unicode#CodePoint} of the range.
   */
  readonly start: CodePoint;
}
