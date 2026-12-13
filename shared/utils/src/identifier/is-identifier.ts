import type { Identifier } from "./identifier";
import { isIdentifierString } from "./is-identifier-string";
import { NOT_IDENTIFIERS } from "./not-identifiers";

/**
 * The {@link isIdentifier} type-guard function determines whether the passed
 * string `maybeIdentifier` is a valid {@link Identifier} (a syntactically
 * valid identifier name that is not a reserved word).
 *
 * @param maybeIdentifier - The string value to be checked.
 *
 * @returns `true` if `maybeIdentifier` is a valid {@link Identifier};
 * otherwise, `false`.
 *
 * @public
 */
export function isIdentifier(
  maybeIdentifier: string,
): maybeIdentifier is Identifier {
  return (
    isIdentifierString(maybeIdentifier) && !NOT_IDENTIFIERS.has(maybeIdentifier)
  );
}
