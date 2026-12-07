import type { TokenKind } from "../token-kind/token-kind";

/**
 * The {@link GenericToken} interface represents the base structure shared by
 * all CSS Syntax Module Level 3 tokens, discriminated by
 * {@link GenericToken.kind}.
 *
 * @typeParam TType - The specific {@link TokenKind} discriminant of the token.
 *
 * @public
 */
export interface GenericToken<TType extends TokenKind = TokenKind> {
  /**
   * The {@link GenericToken.kind} read-only property returns the
   * {@link TokenKind} discriminant of this token.
   */
  readonly kind: TType;
}
