/**
 * The {@link Indexed} interface represents an indexed collection. Such
 * collections allow access to an element via its index. Indices start at `0`
 * and must fall within the range of safe integers.
 *
 * @typeParam TElement - The type of elements in the indexed collection.
 *
 * @public
 */
export interface Indexed<TElement = unknown> {
  /**
   * The `Indexed[index]` allows reading or writing elements this collection by
   * their indices.
   */
  [index: number]: TElement;

  /**
   * The {@link Indexed.length} read-only property represents the number of
   * elements in that {@link Indexed} object. The value is an unsigned, 32-bit
   * integer that is always numerically greater than the highest index in the
   * {@link Indexed} object.
   */
  readonly length: number;
}
