import type { CodePoint, HyphenMinus, PlusSign } from "@positron/unicode";
import type { Nullish } from "@positron/utils";

import type { TokenKind } from "../token-kind/token-kind";

import type { CodePointsToken } from "./code-points-token";

/**
 * The {@link NumericalToken} interface represents a {@link CodePointsToken}
 * with a numeric representation and an optional explicit sign (`+` or `-`).
 *
 * @typeParam TKind - The specific {@link TokenKind} discriminant of the token.
 *
 * @public
 */
export interface NumericalToken<
  TKind extends TokenKind = TokenKind,
> extends CodePointsToken<TKind, readonly [CodePoint, ...CodePoint[]]> {
  /**
   * The {@link NumericalToken.sign} read-only property returns the explicit
   * sign code point (`+` or `-`), or `null` if omitted.
   */
  readonly sign: Nullish<HyphenMinus | PlusSign>;
}
