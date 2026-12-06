import type { CodePoint } from "@positron/unicode";

import type { TokenKindCodePoints } from "../token-kind/token-kind-code-points";

import type { ValueToken } from "./value-token";

/**
 * The {@link CodePointsToken} type represents a {@link ValueToken} whose
 * value is a sequence of {@link @positron/unicode#CodePoint} values.
 *
 * @typeParam TType - The specific {@link TokenKindCodePoints} discriminant of
 * the token.
 *
 * @public
 */
export type CodePointsToken<
  TType extends TokenKindCodePoints = TokenKindCodePoints,
> = ValueToken<TType, readonly CodePoint[]>;
