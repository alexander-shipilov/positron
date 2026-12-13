import type { CodePoint } from "@positron/unicode";

import type { UnicodeRangeTokenKind } from "../token-kind/unicode-range-token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link UnicodeRangeToken} interface represents a CSS
 * `<unicode-range-token>` spanning `[start, end]`.
 *
 * @public
 */
export interface UnicodeRangeToken extends GenericToken<UnicodeRangeTokenKind> {
  /**
   * The {@link UnicodeRangeToken.end} read-only property returns the
   * inclusive ending code-point sequence of the range.
   */
  readonly end: readonly [CodePoint, ...CodePoint[]];

  /**
   * The {@link UnicodeRangeToken.start} read-only property returns the
   * inclusive starting code-point sequence of the range.
   */
  readonly start: readonly [CodePoint, ...CodePoint[]];
}
