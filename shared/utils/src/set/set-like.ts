/**
 * The {@link SetLike} interface represents a read-only, type-safe
 * set-like collection of unique keys.
 *
 * @typeParam TKey - The type of keys stored in the collection.
 *
 * @public
 */
export interface SetLike<TKey> {
  /**
   * The {@link SetLike.size} property returns the number of unique
   * elements in this collection.
   */
  readonly size: number;

  /**
   * The {@link SetLike.has} method returns a `boolean` indicating whether
   * an element with the specified `key` exists in this collection.
   *
   * @param key - The key to test for presence in the collection.
   *
   * @returns `true` if an element with the specified `key` exists;
   * otherwise,
   * `false`.
   */
  has(key: TKey): boolean;

  /**
   * The {@link SetLike.keys} method returns a new `IterableIterator`
   * object that yields the keys for each element in this collection in
   * insertion order.
   *
   * @returns A new `IterableIterator` containing the keys of the collection.
   */
  keys(): IterableIterator<TKey>;
}
