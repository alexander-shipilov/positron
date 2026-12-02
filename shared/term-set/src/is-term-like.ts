/**
 * The {@link isTermLike} function determines whether the passed
 * `maybeTermLike` can be used as term.
 *
 * @param maybeTermLike - The string to be converting to a term.
 *
 * @returns `true` if `maybeTermLike` can be used as term, `false` otherwise.
 *
 * @internal
 */
export function isTermLike(maybeTermLike: Lowercase<string>): boolean {
  return maybeTermLike !== "" && maybeTermLike.trim() === maybeTermLike;
}
