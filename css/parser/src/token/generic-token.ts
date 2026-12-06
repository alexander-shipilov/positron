import type { TokenKind } from "../token-kind/token-kind";

export interface GenericToken<TType extends TokenKind = TokenKind> {
  /**
   * The {@link GenericToken.kind} read-only property returns the
   * {@link TokenKind} discriminant of this token.
   */
  readonly kind: TType;
}
