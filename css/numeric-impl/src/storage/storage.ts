/**
 * The {@link Storage} class provides a `WeakMap`-backed key-value store
 * for associating internal slots or cached values with object instances.
 *
 * @typeParam TTarget - The object key type.
 *
 * @typeParam TInternals - The stored value type.
 *
 * @public
 */
export interface Storage<TTarget extends object, TInternals> {
  /**
   * The {@link Storage.get} method retrieves the entry associated with
   * `target` or initializes and stores a new entry via `creator`.
   *
   * @param target - The key object whose entry is requested.
   *
   * @param creator - The factory callback invoked when no entry exists yet.
   *
   * @returns The existing or newly created entry for `target`.
   */
  get(target: TTarget, creator: () => TInternals): TInternals;

  /**
   * The {@link Storage.has} method checks whether an entry exists for
   * `key`.
   *
   * @param key - The object key to look up.
   *
   * @returns `true` if `key` has an associated entry; otherwise, `false`.
   */
  has(key: TTarget): boolean;
}
