/**
 * The {@link Polymorphic} interface represents an entity with a primary
 * signature and a non-empty tuple of all overload signatures.
 *
 * @typeParam TSignature - The type of the primary signature.
 *
 * @typeParam TOverloads - The tuple type of additional overload signatures.
 *
 * @public
 */
export interface Polymorphic<
  TSignature = unknown,
  TOverloads extends readonly TSignature[] = readonly [],
> {
  /**
   * The {@link Polymorphic.overloads} read-only property represents a
   * non-empty tuple of all overload signatures, starting with the primary
   * signature at index `0`.
   */
  readonly overloads: readonly [TSignature, ...TOverloads];

  /**
   * The {@link Polymorphic.signature} read-only property represents the
   * primary signature.
   */
  readonly signature: TSignature;
}
