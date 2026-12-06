import type { CodePoint } from "@positron/unicode";

import type { TokenKind } from "../token-kind/token-kind";

import type { ValueToken } from "./value-token";

/**
 * The {@link CodePointsToken} interface represents a {@link GenericToken}
 * whose value is a sequence of {@link @positron/unicode#CodePoint}.
 *
 * @typeParam TType - The specific {@link TokenKind} discriminant of the token.
 *
 * @public
 */
export type CodePointsToken<TType extends TokenKind> = ValueToken<
  TType,
  readonly CodePoint[]
>;
