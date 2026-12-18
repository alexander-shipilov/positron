import type { Nullish, SetLike } from "@positron/utils";
import { lowercase } from "@positron/utils";

import { toTerm } from "./to-term";

/**
 * The {@link TermSet} class serves as a helper object for storing and matching
 * terms. Terms are stored in lowercase and in alphabetical order.
 *
 * @example
 *
 * ```ts
 * import { TermSet } from "@positron/term-set";
 *
 * const terms = new TermSet(["foo", "bar"]);
 *
 * console.log(terms.has("foo"));
 * console.log(terms.has("bar"));
 * // >> true
 *
 * console.log(terms.matches("Foo"));
 * console.log(terms.matches("BAR"));
 * // >> true
 * ```
 *
 * @typeParam TItem - The union of terms this set contains.
 *
 * @public
 */
export class TermSet<TItem extends Lowercase<string>>
  implements Iterable<TItem>, SetLike<TItem>
{
  readonly #terms: ReadonlySet<TItem>;

  /**
   * {@inheritDoc @positron/utils#SetLike.size}
   */
  public get size(): number {
    return this.#terms.size;
  }

  /**
   * The {@link TermSet} constructor creates a new instance of {@link TermSet}.
   *
   * @remarks
   * All passed terms are stored in alphabetical order and in lowercase.
   *
   * @param terms - The iterable object of dictionary terms.
   *
   * @throws `TypeError` If `terms` contain an empty string, or a string that
   * begins or ends with whitespace characters.
   */
  public constructor(terms: Iterable<TItem>) {
    this.#terms = new Set(
      [...terms].map(toTerm).sort((t1, t2) => (t1 < t2 ? -1 : t1 > t2 ? 1 : 0)),
    );
  }

  /**
   * The {@link TermSet.(has:1)} type-guard method determines whether the
   * passed `value` is a term contained within this set.
   *
   * @example
   * ```ts
   * import { TermSet } from "@positron/term-set";
   *
   * const frequency = new TermSet(["hz", "khz"]);
   *
   * console.log(frequency.has("hz"));
   * // >> true
   *
   * console.log(frequency.has("KHZ"));
   * // >> false
   * ```
   *
   * @param value - The value to be searched among items of this set.
   *
   * @returns `true` if `value` is found.
   */
  public has(value: string): value is TItem;

  /**
   * {@inheritDoc @positron/utils#SetLike.has}
   */
  public has(value: TItem): boolean;

  public has(value: string): boolean {
    return (this.#terms as ReadonlySet<string>).has(value);
  }

  /**
   * {@inheritDoc @positron/utils#SetLike.keys}
   */
  public keys(): IterableIterator<TItem> {
    return this.#terms.keys();
  }

  /**
   * The {@link TermSet.matches} method determines whether the passed
   * `value` is a dictionary value regardless of character case.
   *
   * @remarks
   * The {@link TermSet.matches} method converts the given `value` to
   * lowercase and performs a search.
   *
   * @example
   * ```ts
   * import { TermSet } from "@positron/term-set";
   *
   * const frequency = new TermSet(["hz", "khz"]);
   *
   * console.log(frequency.matches("hz"));
   * // >> true
   *
   * console.log(frequency.matches("Hz"));
   * // >> true
   *
   * console.log(frequency.matches("kHz"));
   * // >> true
   *
   * console.log(frequency.matches("turn"));
   * // >> false
   * ```
   *
   * @param value - The value to be searched among items of this dictionary.
   *
   * @returns `true` if `value` is found.
   */
  public matches(value: string): boolean {
    return (this.#terms as ReadonlySet<string>).has(lowercase(value));
  }

  /**
   * The {@link TermSet.resolve} method converts the provided `value` into a
   * term contained within this set.
   *
   * @example
   * ```ts
   * import { TermSet } from "@positron/term-set";
   *
   * const frequency = new TermSet(["hz", "khz"]);
   *
   * console.log(frequency.resolve("Hz"));
   * // >> "hz"
   *
   * console.log(frequency.resolve("turn"));
   * // >> null
   * ```
   *
   * @param value - The string for which a term is to be retrieved from this
   * term set.
   *
   * @returns The term contained in this set, or `null` if no term exists for
   * the specified `value`.
   */
  public resolve(value: string): Nullish<TItem> {
    return this.get(value) ?? this.get(lowercase(value));
  }

  /**
   * The `TermSet[Symbol.iterator]` method returns an iterator to iterate
   * dictionary items.
   *
   * @returns An iterator yielding the terms in this set.
   */
  public [Symbol.iterator](): Iterator<TItem> {
    return this.#terms[Symbol.iterator]();
  }

  /**
   * The {@link TermSet.get} method returns an item or `null` if the `value`
   * is not found among items of this set.
   *
   * @param value - Item to be returned.
   *
   * @returns This dictionary item or `null`.
   */
  protected get(value: string): Nullish<TItem> {
    return this.has(value) ? value : null;
  }
}
