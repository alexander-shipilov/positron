import { IDENTIFIER_NAME_REGEXP } from "./identifier-name-regexp";

/**
 * The {@link isIdentifierString} function determines whether the passed string
 * `maybeIdentifierString` matches the syntax of an ECMAScript identifier name
 * (ignoring reserved words).
 *
 * @param maybeIdentifierString - The string to be checked.
 *
 * @returns `true` if `maybeIdentifierString` is a syntactically valid
 * identifier name; otherwise, `false`.
 *
 * @public
 */
export function isIdentifierString(maybeIdentifierString: string): boolean {
  return IDENTIFIER_NAME_REGEXP.test(maybeIdentifierString);
}
