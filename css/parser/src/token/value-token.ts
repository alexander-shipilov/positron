import type { TokenKind } from "../token-kind/token-kind";

import type { GenericToken } from "./generic-token";

/**
 * The {@link ValueToken} interface represents a {@link GenericToken} carrying
 * an associated payload value.
 *
 * @typeParam TType - The specific {@link TokenKind} discriminant of the token.
 *
 * @typeParam TValue - The payload value type stored on the token.
 *
 * @public
 */
export interface ValueToken<
  TType extends TokenKind,
  TValue,
> extends GenericToken<TType> {
  /**
   * The {@link ValueToken.value} read-only property returns the payload value
   * of this token.
   */
  readonly value: TValue;
}
