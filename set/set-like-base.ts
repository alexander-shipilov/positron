/**
 * The {@link SetLikeBase} interface defines the common structural members of a
 * set-like collection that do not depend on key type strictness.
 *
 * @typeParam TKey - The type of keys stored in the collection.
 * @public
 */
export interface SetLikeBase<TKey> {
  /**
   * The {@link SetLikeBase.size} property returns the number of unique
   * elements in this collection.
   */
  readonly size: number;

  /**
   * The {@link SetLikeBase.keys} method returns a new `IterableIterator`
   * object that yields the keys for each element in this collection in
   * insertion order.
   *
   * @returns A new `IterableIterator` containing the keys of the collection.
   */
  keys(): IterableIterator<TKey>;
}
