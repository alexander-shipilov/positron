import type { CodePoint } from "@positron/unicode";

import type { TokenKind } from "../token-kind/token-kind";

import type { ValueToken } from "./value-token";

/**
 * The {@link CodePointsToken} type represents a {@link ValueToken} whose
 * value is a sequence of code points.
 *
 * @typeParam TKind - The specific {@link TokenKind} discriminant of the token.
 *
 * @typeParam TCodePoints - The code-point sequence type.
 *
 * @public
 */
export type CodePointsToken<
  TKind extends TokenKind = TokenKind,
  TCodePoints extends readonly CodePoint[] = readonly CodePoint[],
> = ValueToken<TKind, TCodePoints>;
